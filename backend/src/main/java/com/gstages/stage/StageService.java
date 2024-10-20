package com.gstages.stage;

import java.util.List;

public interface StageService {

    List<StageDTO> getAllStages();

    StageDTO addStage(StageDTO stageDTO);

    StageDTO getStageById(Long id);

    StageDTO updateStage(Long id, StageDTO stageDTO);

    void removeStage(Long id);

    boolean doesStageExist(String name, String description);

}
