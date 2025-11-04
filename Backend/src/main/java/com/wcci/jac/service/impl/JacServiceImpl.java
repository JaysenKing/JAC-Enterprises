package com.wcci.jac.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wcci.jac.entity.Jac;
import com.wcci.jac.repository.JacRepository;
import com.wcci.jac.service.JacService;

@Service
public class JacServiceImpl implements JacService {
    @Autowired
    private JacRepository jacRepository;

    @Override 
    public Jac saveJac(Jac jac) {
        return jacRepository.save(jac);
    }

    @Override
    public List<Jac> getAllJacs() {
        return jacRepository.findAll();
    }
}
