package com.mmi.sae.api;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RootController {

  @GetMapping("/")
  public Map<String, Object> root() {
    return Map.of(
        "status", "ok",
        "service", "sae-mmi-api",
        "listeSae", "/api/sae");
  }

  @GetMapping("/api")
  public Map<String, Object> api() {
    return Map.of(
        "status", "ok",
        "endpoints",
            Map.of(
                "GET", "/api/sae",
                "GET_by_id", "/api/sae/{id}",
                "POST", "/api/sae"));
  }
}
