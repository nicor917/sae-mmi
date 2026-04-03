package com.mmi.sae.api;

import java.util.List;

public record SaeCreateRequest(
    String titre,
    String annee,
    String semestre,
    String domaine,
    String competences,
    String ue,
    List<String> auteurs,
    String dateDebut,
    String dateFin,
    double noteObtenue,
    double tauxReussite,
    List<String> imagesIllustration,
    String lienSite,
    String lienProductions
) {}
