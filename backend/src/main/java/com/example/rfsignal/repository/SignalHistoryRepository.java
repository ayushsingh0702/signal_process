package com.example.rfsignal.repository;

import com.example.rfsignal.model.SignalHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SignalHistoryRepository extends JpaRepository<SignalHistory, Long> {
}