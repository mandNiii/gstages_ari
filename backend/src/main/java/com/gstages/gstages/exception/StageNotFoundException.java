package com.gstages.gstages.exception;

public class StageNotFoundException extends RuntimeException {
    public StageNotFoundException(Long id) {
        super(String.format("Stage with id {%s} not found", id));
    }
}
