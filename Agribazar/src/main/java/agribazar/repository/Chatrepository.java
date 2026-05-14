package agribazar.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import agribazar.model.Chat;

public interface Chatrepository extends JpaRepository<Chat, Long>{
    Optional<Chat> findByShopProducts_Id(Long shopProductsId);

}
