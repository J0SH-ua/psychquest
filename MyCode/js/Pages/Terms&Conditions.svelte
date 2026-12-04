<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
</script>

<Layout isActive="Terms & Conditions">
  <section class="py-12 px-6 md:px-20 text-gray-900 dark:text-white transition-colors duration-300">
    <!-- Header Card -->
    <div class="max-w-5xl mx-auto  rounded-xl border border-gray-200 dark:border-[#575757] dark:border-4 shadow-md text-center p-8 mb-12 transition-all duration-300">
      <h1 class="text-3xl font-bold text-orange-500 dark:text-[#F06336]  transition-colors duration-300">Terms and Condition</h1>
      <p class="text-xs mt-2 text-gray-700 font-semibold dark:text-white  transition-colors duration-300">
        Please read these terms carefully before using our website.
      </p>
      <p class="text-xs italic text-gray-500 dark:text-white mt-1  transition-colors duration-300">
        Last updated: September 18, 2025
      </p>
    </div>

    <!-- Content -->
    <div class="max-w-5xl mx-auto space-y-10 leading-relaxed">
      <div>
        <h2 class="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          By accessing and using the OCTA Website, you agree to comply with and be bound by these Terms and Conditions. If you do not agree, you must refrain from using the site.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">2. Purpose of the Website</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          The OCTA website is developed and maintained by the Student Council of the College of Computer Studies. It serves as:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            An official source of information and announcements regarding the organization and department.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            A platform for students to access academic resources such as reviewers and tutorial videos after signing in with their institutional accounts.
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">3. Eligibility</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          This website is intended solely for students, faculty, and staff of the College of Computer Studies, Laguna State Polytechnic University (San Pablo City Campus). Access requires a valid intitutional account.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">4. User Responsibilities</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          By using this website, you agree to:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Use the website solely for academic and organizational purposes.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Keep your login credentials confidential.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Refrain from uploading, disturbing, or sharing inappropriate, harmful, or unauthorized content.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Respect intellectual property rights of provided materials.
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">5. Intellectual Property</h2>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            All content posted on this website, including text, graphics, documents, reviewers, and tutorial videos, is the property of OCTA and/or its authorized contributors.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Materials provided are for personal, educational, and non-commercial use. Redistribution, reproduction, or modification without prior permission is prohibited.
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">6. Prohibited Conduct</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          Users must not:
        </p>
        <ul class="list-disc list-inside space-y-1">
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Attempt to gain unauthorized access to any part of the website.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Misuse the platform for illegal, malicious, or disruptive activities.
          </li>
          <li class="text-gray-700 pl-14 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
            Share downloaded materials outside intended academic use. 
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">7. Disclaimer of Warranties</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          The OCTA website is provided "as is". While efforts are made to ensure accuracy, OCTA does not guarantee that all content will always be error-free, up-to-date, or uninterrupted.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">8. Limitation of Liability</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          OCTA, its officers, and members will not be liable for any damages arising from the use of this website, including loss of data, unathorized access, or academic outcomes.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">9. Termination of Access</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          OCTA reserves the right to restrict or revoke a user's access if violations of these Terms are found.
        </p>
      </div>

      <div>
        <h2 class="text-xl font-semibold mb-2">10. Change to the Terms</h2>
        <p class="text-gray-700 pl-8 pr-4 leading-relaxed dark:text-white transition-colors duration-300">
          OCTA may update these Terms from time to time. Users will be notified of significant changes through the website.
        </p>
      </div>
    </div>
  </section>
</Layout>
