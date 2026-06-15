package agribazar.model;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import com.fasterxml.jackson.annotation.JsonIgnore;
@lombok.Setter
@lombok.Getter
@lombok.AllArgsConstructor
@lombok.NoArgsConstructor
@lombok.Data
@jakarta.persistence.Entity
public class User {
	@jakarta.persistence.Id
	@jakarta.persistence.GeneratedValue(strategy = jakarta.persistence.GenerationType.AUTO)
	private Long id;
	private String email;
	private String password;
	private String name;
	@jakarta.persistence.Enumerated(jakarta.persistence.EnumType.STRING)
	private Role role;
private String villageName;
@OneToOne(mappedBy = "user",cascade = CascadeType.ALL)
private Cart cart;
@OneToOne(mappedBy = "user",cascade = CascadeType.ALL)
private WishList wishList;
@JsonIgnore
@OneToOne(mappedBy = "owner",cascade = CascadeType.ALL)
private Shops shop;
@OneToMany(mappedBy = "sender")
@JsonIgnore
private List<ChatMessage> messages;
}
