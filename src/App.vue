<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

</script>

<template>
  <Header/>
  <Footer/>
  <a
    href="https://wa.me/528331646357"
    class="whatsapp-float"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contactar por WhatsApp"
  >
    <img src="/img/social.png" alt="WhatsApp" />
  </a>
  
</template>

<style scoped>
 .whatsapp-float {
   position: fixed;
   right: 16px;
   bottom: 16px;
   width: 64px;
   height: 64px;
   z-index: 1000;
 }
 .whatsapp-float img {
   width: 100%;
   height: 100%;
   object-fit: contain;
   border-radius: 50%;
   box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
   transition: transform 0.2s ease, box-shadow 0.2s ease;
 }
 .whatsapp-float:hover img {
   transform: scale(1.05);
   box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
 }
 @media (max-width: 576px) {
   .whatsapp-float {
     right: 12px;
     bottom: 12px;
     width: 56px;
     height: 56px;
   }
 }

</style>
