package com.example.rfsignal.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "signal_history")
public class SignalHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double frequency;
    private double signalStrength;
    private double noise;
    private int modulation;
    private int pattern;
    private String signalType;
    private double confidence;
    private String reason;
    private String alert;
    private LocalDateTime timestamp;

    // Constructors, getters, setters

    public SignalHistory() {}

    public SignalHistory(double frequency, double signalStrength, double noise, int modulation, int pattern,
                         String signalType, double confidence, String reason, String alert) {
        this.frequency = frequency;
        this.signalStrength = signalStrength;
        this.noise = noise;
        this.modulation = modulation;
        this.pattern = pattern;
        this.signalType = signalType;
        this.confidence = confidence;
        this.reason = reason;
        this.alert = alert;
        this.timestamp = LocalDateTime.now();
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public double getFrequency() { return frequency; }
    public void setFrequency(double frequency) { this.frequency = frequency; }

    public double getSignalStrength() { return signalStrength; }
    public void setSignalStrength(double signalStrength) { this.signalStrength = signalStrength; }

    public double getNoise() { return noise; }
    public void setNoise(double noise) { this.noise = noise; }

    public int getModulation() { return modulation; }
    public void setModulation(int modulation) { this.modulation = modulation; }

    public int getPattern() { return pattern; }
    public void setPattern(int pattern) { this.pattern = pattern; }

    public String getSignalType() { return signalType; }
    public void setSignalType(String signalType) { this.signalType = signalType; }

    public double getConfidence() { return confidence; }
    public void setConfidence(double confidence) { this.confidence = confidence; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getAlert() { return alert; }
    public void setAlert(String alert) { this.alert = alert; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}