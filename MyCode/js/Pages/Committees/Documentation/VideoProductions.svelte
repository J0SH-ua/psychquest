<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Video Productions"
  isActive="Committees"
  TeamImage = "VideoProductions_Team"
  OrgType="Media and Documentation"
  OrgTitle="Video Production Committee"
  OrgAcronym="VP"
  OrgTagline="Capturing stories and creating engaging video content."
  OrgHero="VideoProductions_HeroLogo"
  OrgLogo="VideoProductions_svg"
  DarkOrgLogo="dark_VideoProductions_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_videoproductions"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Video Production Committee, the team that captures moments, creates engaging videos, and tells stories that inspire in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
