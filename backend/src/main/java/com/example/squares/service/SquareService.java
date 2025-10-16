package com.example.squares.service;

import com.example.squares.model.Square;
import com.example.squares.repo.InMemorySquareRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class SquareService {
  private final InMemorySquareRepository repo;

  public SquareService(InMemorySquareRepository repo) { this.repo = repo; }

  public List<Square> list() { return repo.findAll(); }

  public Square get(Long id) {
    return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Square not found"));
  }

  public Square upsertByRowCol(int row, int col, String value, boolean readOnly) {
    Square s = repo.findByRowCol(row, col).orElse(new Square(null, row, col, null, false));
    s.setValue(value);
    s.setReadOnly(readOnly);
    return repo.save(s);
  }

  public Square create(Square s) { return repo.save(s); }

  public Square update(Long id, Square s) {
    Square existing = get(id);
    existing.setRow(s.getRow());
    existing.setCol(s.getCol());
    existing.setValue(s.getValue());
    existing.setReadOnly(s.getReadOnly());
    return repo.save(existing);
  }

  public void delete(Long id) { repo.delete(id); }
}
