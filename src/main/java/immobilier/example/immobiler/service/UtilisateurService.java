package immobilier.example.immobilier.service;

import immobilier.example.immobilier.Entity.Role;
import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.repository.UtilisateurRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class UtilisateurService {

    private final UtilisateurRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UtilisateurService(UtilisateurRepository repository,
                              PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    // Afficher tous les utilisateurs
    public List<Utilisateur> getAll() {
        return repository.findAll();
    }

    // Consulter un utilisateur par ID
    public Optional<Utilisateur> getById(Long id) {
        return repository.findById(id);
    }

    // Ajouter un utilisateur (inscription)
    public Utilisateur ajouter(Utilisateur u) {
        if (u.getEmail() == null || u.getEmail().isBlank()
                || u.getMotDePasse() == null || u.getMotDePasse().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "E-mail et mot de passe obligatoires");
        }
        if (repository.existsByEmail(u.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Cet e-mail est déjà utilisé");
        }
        if (u.getRole() == null) {
            u.setRole(Role.LOCATAIRE);
        }
        // Le mot de passe est crypté avec BCrypt
        u.setMotDePasse(passwordEncoder.encode(u.getMotDePasse()));
        return repository.save(u);
    }

    // Modifier un utilisateur (le mot de passe n'est pas changé ici)
    public Utilisateur modifier(Long id, Utilisateur u) {
        Utilisateur ancien = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Utilisateur introuvable"));
        ancien.setNom(u.getNom());
        ancien.setPrenom(u.getPrenom());
        ancien.setTelephone(u.getTelephone());
        return repository.save(ancien);
    }

    // Supprimer un utilisateur
    public void supprimer(Long id) {
        repository.deleteById(id);
    }
}
