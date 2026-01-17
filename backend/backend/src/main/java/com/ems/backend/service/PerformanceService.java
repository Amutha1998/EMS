package com.ems.backend.service;

import com.ems.backend.entity.PerformanceReview;
import com.ems.backend.repository.PerformanceReviewRepository;
import com.ems.backend.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PerformanceService {

    @Autowired
    private PerformanceReviewRepository performanceReviewRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public PerformanceReview createReview(PerformanceReview review) {
        return performanceReviewRepository.save(review);
    }

    public PerformanceReview updateReview(Long reviewId, PerformanceReview reviewDetails) {
        PerformanceReview review = performanceReviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        review.setRating(reviewDetails.getRating());
        review.setFeedback(reviewDetails.getFeedback());
        review.setStrengths(reviewDetails.getStrengths());
        review.setAreasOfImprovement(reviewDetails.getAreasOfImprovement());
        review.setOverallComments(reviewDetails.getOverallComments());

        return performanceReviewRepository.save(review);
    }

    public PerformanceReview getReviewById(Long reviewId) {
        return performanceReviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));
    }

    public List<PerformanceReview> getEmployeeReviews(Long employeeId) {
        return performanceReviewRepository.findByEmployeeId(employeeId);
    }

    public List<PerformanceReview> getReviewsByReviewer(Long reviewerId) {
        return performanceReviewRepository.findByReviewerId(reviewerId);
    }

    public void deleteReview(Long reviewId) {
        performanceReviewRepository.deleteById(reviewId);
    }
}
