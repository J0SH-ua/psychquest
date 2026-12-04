<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Sponsorship & Partnership"
  isActive="Committees"
  TeamImage="SponsorshipPartnership_Team"
  OrgType="Finance and Audit"
  OrgTitle="Sponsorship and Partnership Committee"
  OrgAcronym="SP"
  OrgTagline="Building strong partnerships to support organizational growth."
  OrgHero="SponsorshipPartnership_HeroLogo"
  OrgLogo="SponsorshipPartnership_svg"
  DarkOrgLogo="dark_SponsorshipPartnership_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_sponsorshippartnership"
  OrgTeam="orgCommittees"
  OrgIntro=" We’re OCTA’s Sponsorship & Partnership Committee, for the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>
