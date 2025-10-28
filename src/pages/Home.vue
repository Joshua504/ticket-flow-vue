<script setup>
import styles from "../styles/home.module.scss";
import { RouterLink } from "vue-router";
import plus from "../assets/icons/plus.svg";
import robot from "../assets/icons/robot.svg";
import collaboration from "../assets/icons/collaboration.svg";
import analytics from "../assets/icons/analytics.svg";
import av_1 from "../assets/img/av-1.png";
import av_2 from "../assets/img/av-2.png";
import av_3 from "../assets/img/Blue Background.gif";
</script>

<template>
  <header :class="styles.header">
    <div :class="styles.header_card">
      <h1>ZenDesk</h1>
      <img :src="av_3" alt="" />
    </div>
    <div :class="styles.header_text">
      <p>
        Effortlessly manage, track, and resolve tickets with Ticket Flow—your
        all-in-one solution for streamlined support, seamless collaboration, and
        boosted productivity. Simplify your workflow and keep your team and
        customers happy!
      </p>
      <section :class="styles.cta_section">
        <RouterLink :class="styles.cta" to="/auth/login">
          Get started
        </RouterLink>
        <RouterLink :class="styles.cta" to="/auth/login">
          Login
        </RouterLink>
      </section>
    </div>
    <div :class="styles.block"></div>
    <div :class="styles.circle"></div>
  </header>

  <main :class="styles.main">
    <div :class="styles.feature">
      <h2>Powerful features, Effortless workflow</h2>
      <p>Discover the tools that will revolutionize your support process.</p>
      <section :class="styles.feature_card_section">
        <div :class="styles.feature_card">
          <div :class="styles.card_icon">
            <img :src="plus" alt="" />
          </div>
          <h3>Effortless Ticket Creation</h3>
          <p>
            Quickly create and assign tickets with our streamlined interface,
            ensuring no customer query gets lost.
          </p>
        </div>

        <div :class="styles.feature_card">
          <div :class="styles.card_icon">
            <img :src="robot" alt="" />
          </div>
          <h3>smart priotization</h3>
          <p>
            automate ticket routing and priotization based on custom rules to focus
            on what matters most
          </p>
        </div>

        <div :class="styles.feature_card">
          <div :class="styles.card_icon">
            <img :src="collaboration" alt="" />
          </div>
          <h3>Collaborative workspace</h3>
          <p>
            Easily collaborate with your team in real-time, ensuring that everyone
            is on the same page and working towards the same goals.
          </p>
        </div>

        <div :class="styles.feature_card">
          <div :class="styles.card_icon">
            <img :src="analytics" alt="" />
          </div>
          <h3>Analytics and Reporting</h3>
          <p>
            Gain valuable insights into your teams performance and customer
            satisfaction with our comprehensive reporting tools
          </p>
        </div>
      </section>
    </div>

    <div :class="styles.testimonial">
      <h2>Loved by Teams Worldwide</h2>
      <p>Don't just take our word for it. Here's what our users are saying.</p>
      <section :class="styles.testimonial_section">
        <div :class="styles.testimonial_card">
          <p :class="styles.test_text">
            "I've been using this tool for a few months now, and it has made a huge
            difference in how we handle customer support. The intuitive interface
            and powerful features have streamlined our workflow, allowing us to
            respond to tickets faster. "
          </p>
          <div :class="styles.user_info">
            <div :class="styles.avatar">
              <img :src="av_1" alt="" />
            </div>
            <div>
              <h3>John Doe</h3>
              <p>CEO, ABC Corp</p>
            </div>
          </div>
        </div>

        <div :class="styles.testimonial_card">
          <p :class="styles.test_text">
            "After several months of using this tool, I’ve noticed a remarkable
            improvement in our customer support process. Its user-friendly design
            and robust features have truly optimized our workflow, enabling us to
            address tickets swiftly and with greater accuracy."
          </p>
          <div :class="styles.user_info">
            <div :class="styles.avatar">
              <img :src="av_2" alt="" />
            </div>
            <div>
              <h3>0x anon</h3>
              <p>CEO, ABC Corp</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
/* Assuming styles are in home.module.scss, but since it's module, perhaps import it */
/* In Vue SFC with scoped, but for modules, better to use :class */
</style>
