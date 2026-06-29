package com.boss.portfolio_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String role;

    @Column(nullable = false, length = 3000)
    private String review;

    @Column(nullable = false)
    private Integer rating;

    public Review() {
    }

    public Review(
            Long id,
            String name,
            String role,
            String review,
            Integer rating
    ) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.review = review;
        this.rating = rating;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getRole() {
        return role;
    }

    public String getReview() {
        return review;
    }

    public Integer getRating() {
        return rating;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public void setReview(String review) {
        this.review = review;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }
}