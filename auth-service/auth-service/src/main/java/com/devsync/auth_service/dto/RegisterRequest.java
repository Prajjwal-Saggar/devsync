package com.devsync.auth_service.dto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank(message = "Name is Required")
    private String name ;
    @NotBlank(message = "Email is Required")
    @Email(message = "Enter Valid Email")
    private String email;
    @NotBlank(message = "Password is Required")
    @Size(min = 6  , message = "Password must be at least of 6 characters")
    private String password;
    @NotBlank(message = "Role is Required")
    private String role; //DEVELOPER , TEAM_LEAD , ADMIN
}
