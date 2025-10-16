package com.example.squares.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class Square {
  private Long id;
  @Min(0)
  private int row;
  @Min(0)
  private int col;
  private String value; // nullable
  @NotNull
  private Boolean readOnly = false;

  public Square() {}

  public Square(Long id, int row, int col, String value, Boolean readOnly) {
    this.id = id;
    this.row = row;
    this.col = col;
    this.value = value;
    this.readOnly = readOnly;
  }

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public int getRow() { return row; }
  public void setRow(int row) { this.row = row; }
  public int getCol() { return col; }
  public void setCol(int col) { this.col = col; }
  public String getValue() { return value; }
  public void setValue(String value) { this.value = value; }
  public Boolean getReadOnly() { return readOnly; }
  public void setReadOnly(Boolean readOnly) { this.readOnly = readOnly; }
}
