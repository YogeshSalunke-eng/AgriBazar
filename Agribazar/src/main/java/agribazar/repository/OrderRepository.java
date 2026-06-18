package agribazar.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import agribazar.model.Order;

public interface OrderRepository extends JpaRepository<Order,Long> {
List<Order> findByShopId(Long shopId);
List<Order> findByCustomerId(Long customerId);
}
