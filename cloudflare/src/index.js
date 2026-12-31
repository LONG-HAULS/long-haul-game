// Cloudflare Worker: serves game assets + jobs API. Deploy: npx wrangler deploy
const jobs=[{from:"Dallas",to:"Houston",cargo:"Dry Van",pay:1850,miles:412},{from:"Austin",to:"San Antonio",cargo:"Refrigerated",pay:720,miles:80}];
export default{async fetch(req,env){const u=new URL(req.url);
 if(u.pathname==="/api/health")return Response.json({ok:true,game:"LONG HAUL",homeBase:"Texas"});
 if(u.pathname==="/api/jobs")return Response.json({jobs});
 return env.ASSETS.fetch(req);}};
