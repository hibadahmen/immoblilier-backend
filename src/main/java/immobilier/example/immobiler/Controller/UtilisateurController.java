
package immobilier.example.immobilier.Controller;

import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.service.UtilisateurService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/utilisateurs")
public class UtilisateurController {

    private final UtilisateurService service;

    public UtilisateurController(UtilisateurService service) {
        this.service = service;
    }

    // Afficher tous les utilisateurs
    @GetMapping
    public List<Utilisateur> listeUtilisateurs() {
        return service.getAll();
    }

    // Consulter un utilisateur
    @GetMapping("/{id}")
    public Utilisateur consulterUtilisateur(@PathVariable Long id) {
        return service.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Utilisateur introuvable"));
    }

    // Ajouter un utilisateur
    @PostMapping
    public Utilisateur ajouter(@RequestBody Utilisateur u) {
        return service.ajouter(u);
    }

    // Modifier un utilisateur
    @PutMapping("/{id}")
    public Utilisateur modifier(
            @PathVariable Long id,
            @RequestBody Utilisateur u) {
        return service.modifier(id, u);
    }

    // Supprimer un utilisateur
    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Long id) {
        service.supprimer(id);
    }
}
