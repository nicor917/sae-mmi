package com.mmi.sae.api;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sae")
public class SaeController {

  private final SaeStore store;

  public SaeController(SaeStore store) {
    this.store = store;
  }

  @GetMapping
  public List<Sae> list() {
    return store.findAll();
  }

  @GetMapping("/{id}")
  public ResponseEntity<Sae> get(@PathVariable String id) {
    return store.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
  }

  @PostMapping
  public ResponseEntity<Sae> create(@RequestBody SaeCreateRequest body) {
    Sae created = store.save(body);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
  }
}
