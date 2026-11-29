
package immobilier.example.immobilier.Controller;

import immobilier.example.immobilier.Entity.DemandeLocation;
import immobilier.example.immobilier.service.DemandeLocationService;

import org.springframework.web.bind.annotation.*;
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

    // Consulter une demande par ID
    @GetMapping("/{id}")
    public DemandeLocation consulterDemande(@PathVariable Long id) {
        return service.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Demande introuvable"));
    }

    // Envoyer une demande
    @PostMapping
    public DemandeLocation envoyerDemande(
            @RequestBody DemandeLocation d) {
        return service.ajouter(d);
    }

    // Modifier une demande
    @PutMapping("/{id}")
    public DemandeLocation modifierDemande(
            @PathVariable Long id,
            @RequestBody DemandeLocation d) {
        return service.modifier(id, d);
    }

    // Accepter une demande
    @PutMapping("/{id}/accepter")
    public DemandeLocation accepterDemande(@PathVariable Long id) {
        return service.accepter(id);
    }

    // Refuser une demande
    @PutMapping("/{id}/refuser")
    public DemandeLocation refuserDemande(@PathVariable Long id) {
        return service.refuser(id);
    }

    // Supprimer une demande
    @DeleteMapping("/{id}")
    public void supprimerDemande(@PathVariable Long id) {
        service.supprimer(id);
    }
}
