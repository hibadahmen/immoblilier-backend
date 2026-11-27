package immobilier.example.immobilier.service;

import immobilier.example.immobilier.Entity.Logement;
import immobilier.example.immobilier.repository.LogementRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LogementService {

    private final LogementRepository repository;

    public LogementService(LogementRepository repository) {
        this.repository = repository;
    }

    // Afficher tous les logements
    public List<Logement> getAll() {
        return repository.findAll();
    }

    // Consulter un logement par ID
    public Optional<Logement> getById(Long id) {
        return repository.findById(id);
    }

    // Ajouter un logement
    public Logement ajouter(Logement l) {
        return repository.save(l);
    }

    // Modifier un logement
    public Logement modifier(Long id, Logement l) {
        l.setId(id);
        return repository.save(l);
    }

    // Supprimer un logement
    public void supprimer(Long id) {
        repository.deleteById(id);
    }
}
