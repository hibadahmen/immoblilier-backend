package immobilier.example.immobilier.security;

import immobilier.example.immobilier.Entity.Utilisateur;
import immobilier.example.immobilier.repository.UtilisateurRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;
    private final UtilisateurDetailsService detailsService;
    private final UtilisateurRepository utilisateurRepository;

    public AuthController(AuthenticationManager authManager,
                          JwtUtil jwtUtil,
                          UtilisateurDetailsService detailsService,
                          UtilisateurRepository utilisateurRepository) {
        this.authManager = authManager;
        this.jwtUtil = jwtUtil;
        this.detailsService = detailsService;
        this.utilisateurRepository = utilisateurRepository;
    }

    // Corps attendu : { "email": "...", "motDePasse": "..." }
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {

        try {
            authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.email(), request.motDePasse()));
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou mot de passe incorrect");
        }

        UserDetails user = detailsService.loadUserByUsername(request.email());
        Utilisateur u = utilisateurRepository.findByEmail(request.email()).get();

        return Map.of(
                "token", jwtUtil.generateToken(user),
                "id", u.getId(),
                "prenom", u.getPrenom(),
                "nom", u.getNom(),
                "email", u.getEmail(),
                "telephone", u.getTelephone() == null ? "" : u.getTelephone(),
                "role", u.getRole().name()
        );
    }

    public record LoginRequest(String email, String motDePasse) {}
}
