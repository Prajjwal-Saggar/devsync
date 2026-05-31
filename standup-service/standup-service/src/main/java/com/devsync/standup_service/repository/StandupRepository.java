package com.devsync.standup_service.repository;

import com.devsync.standup_service.model.Standup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface StandupRepository extends JpaRepository<Standup, Long> {

    // get all standups for a team on a specific date
    List<Standup> findByTeamNameAndStandupDate(
            String teamName, LocalDate date);

    // get all standups by a specific user
    List<Standup> findByUserEmailOrderByStandupDateDesc(
            String userEmail);

    // get a specific user's standup for today
    Optional<Standup> findByUserEmailAndStandupDate(
            String userEmail, LocalDate date);

    // get all standups for a team between two dates
    List<Standup> findByTeamNameAndStandupDateBetweenOrderByStandupDateDesc(
            String teamName, LocalDate from, LocalDate to);

    // check if a user already posted today
    boolean existsByUserEmailAndStandupDate(
            String userEmail, LocalDate date);

    // get all standups that have blockers for a team
    @Query("SELECT s FROM Standup s WHERE s.teamName = :team " +
            "AND s.blockers IS NOT NULL " +
            "AND s.blockers != '' " +
            "ORDER BY s.standupDate DESC")
    List<Standup> findBlockersByTeam(@Param("team") String teamName);
}