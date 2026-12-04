<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Community Engagements"
  isActive="Committees"
  TeamImage = "CommunityEngagements_Team"
  OrgType="Non-Academic Affairs"
  OrgTitle="Community Engagement Committee"
  OrgAcronym="CE"
  OrgTagline="Connecting with communities to create meaningful impact"
  OrgHero="CommunityEngagements_HeroLogo"
  OrgLogo="CommunityEngagements_svg"
  DarkOrgLogo="dark_CommunityEngagements_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_communityengagement"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Community Engagement Committee, the team that leads outreach programs, and creates meaningful impact beyond campus in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
