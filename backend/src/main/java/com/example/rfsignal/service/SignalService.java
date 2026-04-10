package com.example.rfsignal.service;

import com.example.rfsignal.model.SignalHistory;
import com.example.rfsignal.repository.SignalHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class SignalService {

    @Autowired
    private SignalHistoryRepository repository;

    private final RestTemplate restTemplate = new RestTemplate();
    private final String ML_API_URL = "http://localhost:5000/predict";

    public Map<String, Object> predictSignal(double frequency, double signalStrength, double noise, int modulation, int pattern) {
        // Prepare data for ML API
        Map<String, Object> requestData = new HashMap<>();
        requestData.put("frequency", frequency);
        requestData.put("signal_strength", signalStrength);
        requestData.put("noise", noise);
        requestData.put("modulation", modulation);
        requestData.put("pattern", pattern);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestData, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(ML_API_URL, entity, Map.class);
        Map<String, Object> result = response.getBody();

        // Determine alert
        String alert = getAlert(noise);

        // Save to DB
        SignalHistory history = new SignalHistory(frequency, signalStrength, noise, modulation, pattern,
                (String) result.get("signal_type"), (Double) result.get("confidence"), (String) result.get("reason"), alert);
        repository.save(history);

        result.put("alert", alert);
        return result;
    }

    private String getAlert(double noise) {
        if (noise < 20) return "NORMAL";
        else if (noise <= 50) return "WARNING";
        else return "CRITICAL";
    }

    public Iterable<SignalHistory> getHistory() {
        return repository.findAll();
    }
}