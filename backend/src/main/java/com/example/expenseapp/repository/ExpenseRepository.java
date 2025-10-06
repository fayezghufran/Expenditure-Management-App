package com.example.expenseapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.expenseapp.dto.ExpenseDTO;

@Repository
public interface ExpenseRepository extends JpaRepository<ExpenseDTO, Long>{

}
