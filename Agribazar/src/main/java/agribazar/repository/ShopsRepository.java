package agribazar.repository;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import agribazar.dtos.ShopsDTO;
import agribazar.model.Shops;

public interface ShopsRepository extends JpaRepository<Shops, Long>{
public List<Shops> findById(int id);

Optional<Shops> findByOwnerEmail(String email);
}
