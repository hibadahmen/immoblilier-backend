
package immobilier.example.immobilier.service;

import immobilier.example.immobilier.Entity.DemandeLocation;
import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.Entity.Logement;
import immobilier.example.immobilier.Entity.StatutDemande;

import immobilier.example.immobilier.repository.DemandeLocationRepository;
import immobilier.example.immobilier.repository.UtilisateurRepository;
import immobilier.example.immobilier.repository.LogementRepository;

import org.springframework.stereotype.Service;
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

    // Consulter une demande
    public Optional<DemandeLocation> getById(Long id) {
        return repository.findById(id);
    }

    // Ajouter une demande
    public DemandeLocation ajouter(DemandeLocation d) {

        Utilisateur locataire = utilisateurRepository.findById(
                d.getLocataire().getId())
                .orElseThrow(() ->
                    new RuntimeException("Locataire introuvable"));

        Logement logement = logementRepository.findById(
                d.getLogement().getId())
                .orElseThrow(() ->
                    new RuntimeException("Logement introuvable"));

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

    // Accepter une demande
    public DemandeLocation accepter(Long id) {
        DemandeLocation d = repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Demande introuvable"));

        d.setStatut(StatutDemande.ACCEPTEE);
        return repository.save(d);
    }

    // Refuser une demande
    public DemandeLocation refuser(Long id) {
        DemandeLocation d = repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Demande introuvable"));

        d.setStatut(StatutDemande.REJETEE);
        return repository.save(d);
    }

    // Supprimer une demande
    public void supprimer(Long id) {
        repository.deleteById(id);
    }
}
