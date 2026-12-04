<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Audit"
  isActive="Committees"
  TeamImage = "Audit_Team"
  OrgType="Finance and Audit"
  OrgTitle="Audit Committee"
  OrgAcronym="AUD"
  OrgTagline="Maintaining transparency, accountability, and integrity in all processes. "
  OrgHero="Audit_HeroLogo"
  OrgLogo="Audit_svg"
  DarkOrgLogo="dark_Audit_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_audit"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Audit Committee, the team that maintains transparency, accountability, and integrity in finance and all other processes of the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>

