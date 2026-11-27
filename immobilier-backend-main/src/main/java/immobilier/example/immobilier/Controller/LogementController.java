
package immobilier.example.immobilier.Controller;

import immobilier.example.immobilier.Entity.Logement;
import immobilier.example.immobilier.service.LogementService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/logements")
public class LogementController {

    private final LogementService service;

    public LogementController(LogementService service) {
        this.service = service;
    }

    // Afficher tous les logements
    @GetMapping
    public List<Logement> listeLogements() {
        return service.getAll();
    }

    // Consulter un logement
    @GetMapping("/{id}")
    public Logement consulterLogement(@PathVariable Long id) {
        return service.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Logement introuvable"));
    }

    // Ajouter un logement
    @PostMapping
    public Logement ajouterLogement(@RequestBody Logement l) {
        return service.ajouter(l);
    }

    // Modifier un logement
    @PutMapping("/{id}")
    public Logement modifierLogement(
            @PathVariable Long id,
            @RequestBody Logement l) {
        return service.modifier(id, l);
    }

    // Supprimer un logement
    @DeleteMapping("/{id}")
    public void supprimerLogement(@PathVariable Long id) {
        service.supprimer(id);
    }
}
