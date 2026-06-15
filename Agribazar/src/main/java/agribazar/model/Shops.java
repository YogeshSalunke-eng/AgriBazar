package agribazar.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;

@lombok.Getter
@lombok.Setter
@lombok.AllArgsConstructor
@lombok.NoArgsConstructor
@jakarta.persistence.Entity
public class Shops {
	@jakarta.persistence.GeneratedValue(strategy = jakarta.persistence.GenerationType.IDENTITY)
	@jakarta.persistence.Id
	private Long id;
	private String shopName;
	private String shopAddress;
	@OneToOne
	@JoinColumn(name="user_id")
	private User owner;
	@JsonIgnore
	@OneToMany
	private List<ShopProducts> shopProducts;
	
	
}
