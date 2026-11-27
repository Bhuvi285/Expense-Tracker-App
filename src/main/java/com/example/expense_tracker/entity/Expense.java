package com.example.expense_tracker.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "expense")
public class Expense{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private Double amount;

    private String category;

    //Default Constructor
    public Expense() {

    }

    //Parameterized Constructor
    public Expense(String category, Double amount, String title) {
        this.category = category;
        this.amount = amount;
        this.title = title;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}