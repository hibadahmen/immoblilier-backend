package immobilier.example.immobilier.service;

import immobilier.example.immobilier.Entity.DemandeLocation;
import immobilier.example.immobilier.Entity.Logement;
import immobilier.example.immobilier.Entity.StatutDemande;
import immobilier.example.immobilier.Entity.StatutLogement;
import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.repository.DemandeLocationRepository;
import immobilier.example.immobilier.repository.LogementRepository;
import immobilier.example.immobilier.repository.UtilisateurRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class DemandeLocationService {

    private final DemandeLocationRepository repository;
    private final UtilisateurRepository utilisateurRepository;
    private final LogementRepository logementRepository;

    public DemandeLocationService(
            DemandeLocationRepository repository,
            UtilisateurRepository utilisateurRepository,
            LogementRepository logementRepository) {
        this.repository = repository;
        this.utilisateurRepository = utilisateurRepository;
        this.logementRepository = logementRepository;
    }

    // Afficher toutes les demandes
    public List<DemandeLocation> getAll() {
        return repository.findAll();
    }

    // Demandes envoyées par le locataire connecté
    public List<DemandeLocation> getMesDemandes(String email) {
        return repository.findByLocataireEmail(email);
    }

    // Demandes reçues par le propriétaire connecté
    public List<DemandeLocation> getDemandesRecues(String email) {
        return repository.findByLogementProprietaireEmail(email);
    }

    // Consulter une demande
    public Optional<DemandeLocation> getById(Long id) {
        return repository.findById(id);
    }

    // Ajouter une demande : le locataire est l'utilisateur connecté
    public DemandeLocation ajouter(DemandeLocation d, String emailLocataire) {
        Utilisateur locataire = utilisateurRepository.findByEmail(emailLocataire)
                .orElseThrow(() -> erreur(HttpStatus.NOT_FOUND, "Locataire introuvable"));

        if (d.getLogement() == null || d.getLogement().getId() == null) {
            throw erreur(HttpStatus.BAD_REQUEST, "Logement manquant");
        }
        Logement logement = logementRepository.findById(d.getLogement().getId())
                .orElseThrow(() -> erreur(HttpStatus.NOT_FOUND, "Logement introuvable"));

        if (logement.getStatut() != StatutLogement.DISPONIBLE) {
            throw erreur(HttpStatus.BAD_REQUEST, "Ce logement n'est plus disponible");
        }
        if (d.getDateDebut() == null || d.getDateFin() == null
                || d.getDateFin().isBefore(d.getDateDebut())) {
            throw erreur(HttpStatus.BAD_REQUEST, "Dates invalides");
        }

        d.setId(null);
        d.setLocataire(locataire);
        d.setLogement(logement);
        d.setDate(LocalDate.now());
        d.setStatut(StatutDemande.EN_ATTENTE);
        return repository.save(d);
    }

    // Modifier une demande
    public DemandeLocation modifier(Long id, DemandeLocation d) {
        d.setId(id);
        return repository.save(d);
    }

    // Accepter une demande (le logement devient LOUE)
    public DemandeLocation accepter(Long id, String emailProprietaire) {
        DemandeLocation d = demandeDuProprietaire(id, emailProprietaire);
        d.setStatut(StatutDemande.ACCEPTEE);

        Logement logement = d.getLogement();
        logement.setStatut(StatutLogement.LOUE);
        logementRepository.save(logement);

        return repository.save(d);
    }

    // Refuser une demande
    public DemandeLocation refuser(Long id, String emailProprietaire) {
        DemandeLocation d = demandeDuProprietaire(id, emailProprietaire);
        d.setStatut(StatutDemande.REJETEE);
        return repository.save(d);
    }

    // Supprimer une demande
    public void supprimer(Long id) {
        repository.deleteById(id);
    }

    // Vérifie que la demande concerne un logement de ce propriétaire
    private DemandeLocation demandeDuProprietaire(Long id, String email) {
        DemandeLocation d = repository.findById(id)
                .orElseThrow(() -> erreur(HttpStatus.NOT_FOUND, "Demande introuvable"));
        if (!d.getLogement().getProprietaire().getEmail().equals(email)) {
            throw erreur(HttpStatus.FORBIDDEN, "Cette demande ne vous concerne pas");
        }
        return d;
    }

    private ResponseStatusException erreur(HttpStatus status, String message) {
        return new ResponseStatusException(status, message);
    }
}
