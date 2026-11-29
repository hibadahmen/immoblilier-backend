package immobilier.example.immobilier.security;

import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.repository.UtilisateurRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UtilisateurDetailsService implements UserDetailsService {

    private final UtilisateurRepository repository;

    public UtilisateurDetailsService(UtilisateurRepository repository) {
        this.repository = repository;
    }

    // Ici le "username" est l'email
    @Override
    public UserDetails loadUserByUsername(String email) {
        Utilisateur u = repository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur introuvable"));

        return org.springframework.security.core.userdetails.User
                .withUsername(u.getEmail())
                .password(u.getMotDePasse())
                .roles(u.getRole().name())   // ROLE_LOCATAIRE ou ROLE_PROPRIETAIRE
                .build();
    }
}
