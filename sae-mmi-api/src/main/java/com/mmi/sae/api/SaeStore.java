package com.mmi.sae.api;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.locks.ReadWriteLock;
import java.util.concurrent.locks.ReentrantReadWriteLock;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

@Component
public class SaeStore {

  private final ObjectMapper objectMapper;
  private final List<Sae> saes = new ArrayList<>();
  private final ReadWriteLock lock = new ReentrantReadWriteLock();

  public SaeStore(ObjectMapper objectMapper) throws IOException {
    this.objectMapper = objectMapper;
    loadSeed();
  }

  private void loadSeed() throws IOException {
    ClassPathResource res = new ClassPathResource("sae-seed.json");
    try (InputStream in = res.getInputStream()) {
      List<Sae> list = objectMapper.readValue(in, new TypeReference<>() {});
      lock.writeLock().lock();
      try {
        saes.clear();
        saes.addAll(list);
      } finally {
        lock.writeLock().unlock();
      }
    }
  }

  public List<Sae> findAll() {
    lock.readLock().lock();
    try {
      return List.copyOf(saes);
    } finally {
      lock.readLock().unlock();
    }
  }

  public Optional<Sae> findById(String id) {
    lock.readLock().lock();
    try {
      return saes.stream().filter(s -> s.id().equals(id)).findFirst();
    } finally {
      lock.readLock().unlock();
    }
  }

  public Sae save(SaeCreateRequest req) {
    String id = "new-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12);
    Sae created =
        new Sae(
            id,
            req.titre(),
            req.annee(),
            req.semestre(),
            req.domaine(),
            req.competences(),
            req.ue(),
            req.auteurs(),
            req.dateDebut(),
            req.dateFin(),
            req.noteObtenue(),
            req.tauxReussite(),
            req.imagesIllustration(),
            req.lienSite(),
            req.lienProductions());
    lock.writeLock().lock();
    try {
      saes.add(0, created);
    } finally {
      lock.writeLock().unlock();
    }
    return created;
  }
}
