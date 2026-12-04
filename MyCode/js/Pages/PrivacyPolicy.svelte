<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
</script>

<Layout isActive="Privacy Policy">
  <section class="py-12 px-6 md:px-20 text-gray-900 ">
    <!-- Header Card -->
    <div class="max-w-5xl mx-auto  rounded-xl border border-gray-200 dark:border-[#575757] dark:border-4 shadow-md text-center p-8 mb-12 transition-all duration-300">
      <h1 class="text-3xl font-bold text-orange-500 dark:text-[#F06336] transition-colors duration-300 ">Privacy Policy</h1>
      <p class="text-sm mt-2 text-gray-700 dark:text-white transition-colors duration-300">
        Please read these policy carefully before using our website.
      </p>
    
      <p class="text-xs italic text-gray-500 dark:text-white mt-1 transition-colors duration-300">
        Last updated: September 18, 2025
      </p>
    </div>

    <!-- Content -->
    <div class="max-w-5xl mx-auto space-y-10 leading-relaxed dark:text-white  transition-colors duration-300">
      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">1. Information We Collect</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          When you access the OCTA website, we may collect the following information:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Account Information: Your institutional email and login details for authentication.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Usage Data: Pages visited, resources accessed, and activities within the platform.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Voluntary Information: Any data you submit when participating in surveys, feedback forms, or organization activities.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">2. How We Use Your Information</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          Collected information will only be used for:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Authenticating student users via institutional accounts.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Providing access to reviewers, tutorial, and other academic resources.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Improving website functionality and content.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Communicating important announcements, events, or updates from OCTA.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">3. Data Protection and Security</h2>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">OCTA implements reasonable security measures to protect your personal data.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Access to stored data is restricted to authorized student officers managing the system.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">While we strive to safeguard your information, absolute security cannot be guaranteed.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">4. Data Sharing and Disclosure</h2>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">OCTA does not sell, rent, or trade personal data to third parties.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Information may be shared only with Laguna State Polytechnic University officials if required for academic or administrative purposes.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Data may be disclosed if required by law, regulation, or university policies.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">5. Cookies and Tracking Technology</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          The website may use cookies or similar technologies to enhance user experience and track site usage. Users may disable cookies through their browser settings, though this may affect functionality.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">6. Data Retention</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          User data will be retained only as long as necessary to fulfill academic and organizational purposes.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">7. Your Rights</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          As a student user, you have the right to:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Access the data OCTA holds about you.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Request corrections to inaccurate information.</li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">Request deletion of your personal data, subject to academic and organizational requirements.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">8. Third-Party Links</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          The website may contain links to external sites not operated by OCTA. We are not responsible for the privacy practices or content of those sites.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors duration-300">9. Changes to the Privacy Policy</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          This Privacy Policy may be updated from time to time. Any significant changes will be posted on the website.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white  transition-colors duration-300">10. Contact Information</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          For questions or concerns regarding these Terms or Privacy Policy, you may contact:
        </p>
        <ul class="list-disc list-inside">
          <li class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300"><strong>Organization for Computing and Technology Advancement (OCTA)</strong></li>
          <li class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300"><strong>College of Computer Studies</strong></li>
          <li class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300"><strong>Laguna State Polytechnic University – San Pablo City Campus</strong></li>
        </ul>
      </div>
    </div>
  </section>
</Layout>
