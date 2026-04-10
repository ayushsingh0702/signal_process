package com.example.rfsignal.controller;

import com.example.rfsignal.model.SignalHistory;
import com.example.rfsignal.service.SignalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class SignalController {

    @Autowired
    private SignalService service;

    private final RestTemplate restTemplate = new RestTemplate();
    private final String ML_DATASET_URL = "http://localhost:5000/dataset";

    @PostMapping("/predict")
    public ResponseEntity<Map<String, Object>> predict(@RequestBody Map<String, Double> data) {
        double frequency = data.get("frequency");
        double signalStrength = data.get("signalStrength");
        double noise = data.get("noise");
        int modulation = data.get("modulation").intValue();
        int pattern = data.get("pattern").intValue();

        Map<String, Object> result = service.predictSignal(frequency, signalStrength, noise, modulation, pattern);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/history")
    public ResponseEntity<Iterable<SignalHistory>> getHistory() {
        return ResponseEntity.ok(service.getHistory());
    }

    @GetMapping("/dataset")
    public ResponseEntity<String> getDataset() {
        ResponseEntity<String> response = restTemplate.getForEntity(ML_DATASET_URL, String.class);
        return ResponseEntity.ok(response.getBody());
    }
}