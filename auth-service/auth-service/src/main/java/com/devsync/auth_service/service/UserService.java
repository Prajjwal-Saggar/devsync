package com.devsync.auth_service.service;


import com.devsync.auth_service.dto.AuthResponse;
import com.devsync.auth_service.dto.LoginRequest;
import com.devsync.auth_service.dto.RegisterRequest;
import com.devsync.auth_service.model.AppUser;
import com.devsync.auth_service.model.Role;
import com.devsync.auth_service.repository.UserRepository;
import com.devsync.auth_service.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

        private final PasswordEncoder passwordEncoder;
        private final JwtUtil jwtUtil;
        private final UserRepository userRepository;

        @Transactional
        public AuthResponse register(RegisterRequest registerRequest){
            //1. check if the email already exist
            if(userRepository.existsByEmail(registerRequest.getEmail())){
                throw new RuntimeException("Email Already Registered: " +  registerRequest.getEmail());
            }
            //2. Extract the role
            Role role;
            try {
                role = registerRequest.getRole() != null
                        ? Role.valueOf(registerRequest.getRole().toUpperCase())
                        : Role.DEVELOPER;
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid role: " + registerRequest.getRole());
            }

            //3. Build the entity
            AppUser user = AppUser.builder()
                    .name(registerRequest.getName())
                    .email(registerRequest.getEmail())
                    .password(passwordEncoder.encode(registerRequest.getPassword()))
                    .role(role)
                    .build();
            //4.save to DB
            AppUser saved = userRepository.save(user);
            log.info("New user {} registered with email {} and role {}" , saved.getName() , saved.getEmail() , saved.getRole());
            //5. Build the JWT token
            String token =  jwtUtil.generateToken(saved.getEmail(), saved.getRole().name() , saved.getName())  ;


            return AuthResponse.builder()
                    .token(token)
                    .name(user.getName())
                    .email(user.getEmail())
                    .role(user.getRole().name())
                    .message("Registration successful")
                    .build();
        }


        public AuthResponse login(LoginRequest request){
            // 1. find user by email — throw if not found
            AppUser user  = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(()->new RuntimeException("No Account found with email: "+ request.getEmail()));
            //2. verify hashed password against the version in the DB
            if(!passwordEncoder.matches(request.getPassword(), user.getPassword())){
                throw new RuntimeException("Incorrect Password");
            }
            log.info("User logged in: {}", user.getEmail());
            // 3. generate JWT token
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name()  , user.getName());

            // 4. build and return response
            return AuthResponse.builder()
                    .token(token)
                    .name(user.getName())
                    .email(user.getEmail())
                    .role(user.getRole().name())
                    .message("Login successful")
                    .build();
        }



        //used by other services to get the user most probably the login service
        public AppUser getUserByEmail(String email){
            return userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found: "+ email));
        }


}
