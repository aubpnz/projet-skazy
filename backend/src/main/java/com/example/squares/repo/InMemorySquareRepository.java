package com.example.squares.repo;

import com.example.squares.model.Square;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class InMemorySquareRepository {
  private final Map<Long, Square> byId = new ConcurrentHashMap<>();
  private final AtomicLong idSeq = new AtomicLong(1);

  public List<Square> findAll() { return new ArrayList<>(byId.values()); }

  public Optional<Square> findById(Long id) { return Optional.ofNullable(byId.get(id)); }

  public Optional<Square> findByRowCol(int row, int col) {
    return byId.values().stream().filter(s -> s.getRow() == row && s.getCol() == col).findFirst();
  }

  public Square save(Square square) {
    if (square.getId() == null) {
      square.setId(idSeq.getAndIncrement());
    }
    byId.put(square.getId(), square);
    return square;
  }

  public void delete(Long id) { byId.remove(id); }
}
