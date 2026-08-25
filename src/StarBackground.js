import React, { useEffect } from "react";
import "./team.css"; // Make sure to include your CSS

const StarBackground = () => {
    useEffect(() => {
        const canvas = document.getElementById("starCanvas");
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let stars = [];
        const numStars = 200; // Adjust number of stars for density

        // Function to create a star
        function createStar() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2,
                brightness: Math.random(),
                speed: Math.random() * 0.2,
            };
        }

        // Initialize stars
        for (let i = 0; i < numStars; i++) {
            stars.push(createStar());
        }

        // Draw the stars
        function drawStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            stars.forEach((star) => {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
                ctx.fill();
            });
        }

        // Update star positions & brightness
        function updateStars() {
            stars.forEach((star) => {
                star.brightness = 0.3 + Math.random() * 0.7; // Twinkling effect
                star.y += star.speed; // Slight downward movement

                if (star.y > canvas.height) {
                    star.y = 0; // Reset when star moves off-screen
                }
            });
        }

        // Animate the stars
        function animate() {
            drawStars();
            updateStars();
            requestAnimationFrame(animate);
        }

        animate();

        // Handle window resize
        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            stars = [];
            for (let i = 0; i < numStars; i++) {
                stars.push(createStar());
            }
        });
    }, []);

    return <canvas id="starCanvas"></canvas>;
};

export default StarBackground;
