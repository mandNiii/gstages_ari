package com.gstages.gstages.service;

import com.gstages.gstages.dto.StageDTO;

import java.util.List;

public interface StageService {

    List<StageDTO> getAllStages();

    StageDTO addStage(StageDTO stageDTO);

    StageDTO getStageById(Long id);

    StageDTO updateStage(StageDTO stageDTO);

    void removeStage(Long id);

}
