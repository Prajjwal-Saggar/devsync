package com.devsync.standup_service.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "standups")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Standup {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;
    //who posted this
    @Column(nullable = false)
    private String userEmail;
    @Column(nullable = false)
    private String userName ;

    //the three standup question
    @Column(nullable = false , columnDefinition = "TEXT")
    private String didYesterday;
    @Column(nullable = false , columnDefinition = "TEXT")
    private String doingToday;
    @Column(columnDefinition = "TEXT")
    private String blockers;

    //which team this standup belongs to
    @Column(nullable = false)
    private String teamName ;
    @Column(nullable = false)
    private LocalDate standupDate;
    @Column(nullable = false)
    private LocalDateTime submittedAt;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StandupStatus status;

    //this below run before the JPA creates the entry in the Database or the HIbernate
    @PrePersist
    protected  void onCreate(){
        submittedAt = LocalDateTime.now();
        if(standupDate == null){
            standupDate = LocalDate.now();
        }
        if(status  == null){
            status =StandupStatus.SUBMITTED;
        }
    }





}
