# DeepSeek official prices, api-docs.deepseek.com/quick_start/pricing, read 2026-12-06 (USD / 1M tokens)
P={"flash":{"hit":(0.003,0.006),"miss":(0.15,0.3),"out":(0.6,1.2)},
   "pro":{"hit":(0.022,0.044),"miss":(0.66,1.32),"out":(1.98,3.96)}}
peak_share=0.35  # assumption: share of traffic in peak hours (01-04,06-10 UTC weekdays = 04-07,09-13 MSK)
def rate(m,k): off,pk=P[m][k]; return off*(1-peak_share)+pk*peak_share
def req_cost(m,inp=20000,hit=0.7,out=1500):
    return (inp*hit*rate(m,"hit")+inp*(1-hit)*rate(m,"miss")+out*rate(m,"out"))/1e6
for m in P:
    c=req_cost(m); print(m,"per request $%.4f"%c)
    for n in (300,600,1500): print("  ",n,"req/mo $%.2f"%(n*c))
# sandbox: E2B/Daytona $0.0504 vCPU-h, $0.0162 GiB-h (drydock/northflank, Nov 2026)
sb=1*0.0504+2*0.0162; print("sandbox 1vCPU/2GiB per hour $%.4f"%sb)
for h in (5,10,30): print("  ",h,"h/mo $%.2f"%(h*sb))
# heavy agent task: 15 tool steps, context grows to 60k avg, 90% cache
c=15*req_cost("pro",inp=60000,hit=0.9,out=800); print("agent task 15 steps pro $%.3f"%c)
c=15*req_cost("flash",inp=60000,hit=0.9,out=800); print("agent task 15 steps flash $%.3f"%c)
# local GLM-5.3 753B: rough 8xH100 at assumed $2/GPU-h
print("8xH100 month @ $2/GPU-h: $%.0f"%(8*2*24*30))
