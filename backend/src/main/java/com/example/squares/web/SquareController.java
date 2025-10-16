package com.example.squares.web;

import com.example.squares.model.Square;
import com.example.squares.service.SquareService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/squares")
@CrossOrigin(origins = {"http://localhost:3000"})
public class SquareController {
  private final SquareService service;
  public SquareController(SquareService service) { this.service = service; }

  @GetMapping
  public List<Square> list() { return service.list(); }

  @GetMapping("/{id}")
  public Square get(@PathVariable Long id) { return service.get(id); }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Square create(@Valid @RequestBody Square square) { return service.create(square); }

  @PutMapping("/{id}")
  public Square update(@PathVariable Long id, @Valid @RequestBody Square square) { return service.update(id, square); }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) { service.delete(id); }

  @PostMapping("/upsert")
  public Square upsert(@RequestParam int row, @RequestParam int col, @RequestParam(required = false) String value, @RequestParam(defaultValue = "false") boolean readOnly) {
    return service.upsertByRowCol(row, col, value, readOnly);
  }
}
