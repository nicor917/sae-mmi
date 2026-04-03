package com.mmi.sae.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record Sae(
    String id,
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
