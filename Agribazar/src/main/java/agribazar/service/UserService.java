package agribazar.service;


import org.springframework.security.core.Authentication;

import agribazar.dtos.UserRequestDTO;

public interface UserService {


UserRequestDTO getUser();
}
