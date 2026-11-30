package com.shopeasy.Domain.GS.exceptions;

public class InvalidStoreTransitionException extends IllegalStateException {
    public InvalidStoreTransitionException(String message) {
        super(message);
    }
}
