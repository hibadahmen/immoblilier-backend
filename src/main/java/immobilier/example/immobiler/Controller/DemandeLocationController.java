package immobilier.example.immobilier.Controller;

import immobilier.example.immobilier.Entity.DemandeLocation;
import immobilier.example.immobilier.service.DemandeLocationService;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/demandes")
public class DemandeLocationController {

    private final DemandeLocationService service;

    public DemandeLocationController(DemandeLocationService service) {
        this.service = service;
    }

    // Afficher toutes les demandes
    @GetMapping
    public List<DemandeLocation> listeDemandes() {
        return service.getAll();
    }

    // Locataire : mes demandes envoyées
    @GetMapping("/mes-demandes")
    public List<DemandeLocation> mesDemandes(Authentication auth) {
        return service.getMesDemandes(auth.getName());
    }

    // Propriétaire : demandes reçues
    @GetMapping("/recues")
    public List<DemandeLocation> demandesRecues(Authentication auth) {
        return service.getDemandesRecues(auth.getName());
    }

    // Consulter une demande par ID
    @GetMapping("/{id}")
    public DemandeLocation consulterDemande(@PathVariable Long id) {
        return service.getById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Demande introuvable"));
    }

    // Locataire : envoyer une demande
    @PostMapping
    public DemandeLocation envoyerDemande(@RequestBody DemandeLocation d,
                                          Authentication auth) {
        return service.ajouter(d, auth.getName());
    }

    // Modifier une demande
    @PutMapping("/{id}")
    public DemandeLocation modifierDemande(@PathVariable Long id,
                                           @RequestBody DemandeLocation d) {
        return service.modifier(id, d);
    }

    // Propriétaire : accepter une demande
    @PutMapping("/{id}/accepter")
    public DemandeLocation accepterDemande(@PathVariable Long id, Authentication auth) {
        return service.accepter(id, auth.getName());
    }

    // Propriétaire : refuser une demande
    @PutMapping("/{id}/refuser")
    public DemandeLocation refuserDemande(@PathVariable Long id, Authentication auth) {
        return service.refuser(id, auth.getName());
    }

    // Supprimer une demande
    @DeleteMapping("/{id}")
    public void supprimerDemande(@PathVariable Long id) {
        service.supprimer(id);
    }
}
