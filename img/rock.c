// Original procedural granite wall in low evening light. cc -O2 rock.c -o rock && ./rock > rock.ppm
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define W 1200
#define H 2000
static float h[H][W], b1[H][W], b2[H][W], tmp[H][W];
static unsigned hs(int x,int y,int s){unsigned n=x*374761393u+y*668265263u+s*2246822519u;n=(n^(n>>13))*1274126177u;return n^(n>>16);}
static float r01(int x,int y,int s){return (hs(x,y,s)&0xffffff)/16777215.f;}
static float vn(float x,float y,int s){int i=floorf(x),j=floorf(y);float u=x-i,v=y-j;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);
 float a=r01(i,j,s),b=r01(i+1,j,s),c=r01(i,j+1,s),d=r01(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
static float fbm(float x,float y,int o,int s){float a=.5,t=0;for(int i=0;i<o;i++){t+=a*vn(x,y,s+i);x=x*2.03f+11;y=y*2.03f+7;a*=.5;}return t;}
static void cell(float x,float y,int s,float*d1,float*d2,float*id){int i=floorf(x),j=floorf(y);*d1=*d2=9;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){float px=i+a+r01(i+a,j+b,s),py=j+b+r01(i+a,j+b,s+1),d=hypotf(px-x,py-y);if(d<*d1){*d2=*d1;*d1=d;*id=r01(i+a,j+b,s+2);}else if(d<*d2)*d2=d;}}
static void blur(float (*o)[W],int r){for(int y=0;y<H;y++){double s=0;for(int x=-r;x<=r;x++)s+=h[y][x<0?0:x>=W?W-1:x];for(int x=0;x<W;x++){tmp[y][x]=s/(2*r+1);int a=x+r+1,b=x-r;s+=h[y][a>=W?W-1:a]-h[y][b<0?0:b];}}
 for(int x=0;x<W;x++){double s=0;for(int y=-r;y<=r;y++)s+=tmp[y<0?0:y>=H?H-1:y][x];for(int y=0;y<H;y++){o[y][x]=s/(2*r+1);int a=y+r+1,b=y-r;s+=tmp[a>=H?H-1:a][x]-tmp[b<0?0:b][x];}}}
static float cl(float v){return v<0?0:v>1?1:v;}
int main(){
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float u=x/300.f,v=y/300.f,wx=fbm(u*1.3f,v*1.3f,4,1)-.5f,wy=fbm(u*1.3f+5,v*1.3f,4,9)-.5f;
  float U=u+v*.22f+wx*.34f,V=v+wy*.40f,d1,d2,id,e1,e2,id2;
  cell(U*.62f,V*.34f,30,&d1,&d2,&id);cell(U*2.7f+3,V*1.25f,50,&e1,&e2,&id2);
  float tilt=(id-.5f)*fbm(U*.6f,V*.4f,2,33)*.5f, crack=expf(-powf((d2-d1)/.035f,2)), cr2=expf(-powf((e2-e1)/.03f,2));
  float n=fbm(U*2.2f,V*1.1f,7,70),rd=1-fabsf(2*fbm(U*1.6f+9,V*.8f,6,90)-1);
  h[y][x]=id*.55f+id2*.20f+tilt+n*.42f+rd*.05f-crack*.26f-cr2*.11f+fbm(u*16,v*16,4,120)*.13f;}
 blur(b1,14);blur(b2,70);
 printf("P6\n%d %d\n255\n",W,H);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){int x0=x?x-1:0,x1=x<W-1?x+1:x,y0=y?y-1:0,y1=y<H-1?y+1:y;
  float dx=(h[y][x1]-h[y][x0])*46,dy=(h[y1][x]-h[y0][x])*46;dx+=(b1[y][x1]-b1[y][x0])*90;dy+=(b1[y1][x]-b1[y0][x])*90;
  float l=sqrtf(dx*dx+dy*dy+1),nx=-dx/l,ny=-dy/l,nz=1/l;
  float sun=nx*-.70f+ny*-.42f+nz*.58f;if(sun<0)sun=0;float ao=cl(.62f+(h[y][x]-b1[y][x])*1.5f+(b1[y][x]-b2[y][x])*1.3f);
  float u=x/300.f,v=y/300.f,al=.50f+.22f*(fbm(u*2,v*2,5,200)-.5f)+.16f*(r01(x/2,y/2,300)-.5f)+.10f*(r01(x,y,301)-.5f);
  float st=cl((fbm(u*3.1f+fbm(u,v,3,210),v*.28f,4,220)-.52f)*5);al*=1-.38f*st;
  float ru=cl((fbm(u*1.5f+4,v*.6f,5,240)-.55f)*5);
  float fall=.30f+.85f*expf(-powf((v-1.5f)/2.6f,2))*(.72f+.28f*cl(1.1f-u/4.4f)); 
  float k=sun*1.9f*ao*fall,am=.20f*ao*(.6f+.4f*fall);
  float R=al*(k*1.10f+am*.86f),G=al*(k*.99f+am*.95f),B=al*(k*.84f+am*1.08f);R*=1+.20f*ru;G*=1+.02f*ru;B*=1-.20f*ru;
  float c[3]={R,G,B};for(int i=0;i<3;i++){float t=c[i]*1.5f;t=(t*(2.2f*t+.03f))/(t*(2.1f*t+.59f)+.10f);putchar((int)(255*powf(cl(t),.80f)));}}
}
