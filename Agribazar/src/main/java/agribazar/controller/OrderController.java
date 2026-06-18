package agribazar.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import agribazar.model.User;
import agribazar.model.UserPrincipal;
import agribazar.service.OrderService;
import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import agribazar.dtos.OrderResponseDTO;
import org.springframework.web.bind.annotation.RequestParam;
import agribazar.model.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
private final OrderService orderService;

@PostMapping("/place")
public ResponseEntity<String> placeOrder(
        Authentication authentication) {

    UserPrincipal userPrincipal =
            (UserPrincipal) authentication.getPrincipal();

    orderService.placeOrder(userPrincipal.getId());

    return ResponseEntity.ok(
            "Order placed successfully");
}

// User sees own orders
@GetMapping("/my-orders")
public ResponseEntity<List<OrderResponseDTO>>
getMyOrders(Authentication authentication) {

	UserPrincipal userPrincipal =
            (UserPrincipal) authentication.getPrincipal();

    return ResponseEntity.ok(
            orderService.getMyOrders(
                    userPrincipal.getId()));
}

// Shop owner sees orders of his shop
@GetMapping("/shop/{shopId}")
public ResponseEntity<List<OrderResponseDTO>>
getShopOrders(
        @PathVariable Long shopId) {

    return ResponseEntity.ok(
            orderService.getShopOrders(shopId));
}


@PutMapping("/{orderId}/status")
public ResponseEntity<String> updateStatus(
        @PathVariable Long orderId,
        @RequestParam OrderStatus status) {

    orderService.updateOrderStatus(
            orderId,
            status);

    return ResponseEntity.ok(
            "Order status updated");
}
}

