package com.devsync.standup_service.config;



import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.jspecify.annotations.NonNull;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
@Slf4j
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {


        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;
        // ✅ Let preflight OPTIONS requests pass through untouched
        if ("OPTIONS".equalsIgnoreCase(httpRequest.getMethod())) {
            httpResponse.setStatus(HttpServletResponse.SC_OK);
            filterChain.doFilter(request, response); // still call chain so Spring adds CORS headers
            return;
        }
        String path = request.getRequestURI();

        // skip filter for health check
        if (path.contains("/health")) {
            filterChain.doFilter(request, response);
            return;
        }

        // read Authorization header
        String authHeader = request.getHeader("Authorization");

        // no token provided
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Missing or invalid Authorization header\"}");
            return;
        }

        // strip "Bearer " prefix to get raw token
        String token = authHeader.substring(7);

        // validate token
        if (!jwtUtil.isTokenValid(token)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Invalid or expired token\"}");
            return;
        }

        // token is valid — attach user info to request for controllers to use
        request.setAttribute("userEmail", jwtUtil.extractEmail(token));
        request.setAttribute("userRole",  jwtUtil.extractRole(token));
        request.setAttribute("userName",  jwtUtil.extractName(token));
        // pass request down the chain to the controller
        filterChain.doFilter(request, response);
    }
}
