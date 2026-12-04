<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Publications"
  isActive="Committees"
  TeamImage = "Publications_Team"
  OrgType="Media and Documentation"
  OrgTitle="Publications Committee"
  OrgAcronym="PUB"
  OrgTagline="Sharing knowledge and insights through impactful publications."
  OrgHero="Publications_HeroLogo"
  OrgLogo="Publications_svg"
  DarkOrgLogo="dark_Publications_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_publications"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Publications Committee, the team that shares insights, produces publications, and informs the community with creative content in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
