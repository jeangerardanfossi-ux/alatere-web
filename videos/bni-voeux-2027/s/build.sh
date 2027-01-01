cd "$(dirname "$0")/../v"; npx esbuild main.js --bundle --format=esm --outfile=b.js --log-level=error
python3 - <<'P'
s=open('index.html').read()
import re;s=re.sub(r'window.MEMBERS=.*?</script>',lambda m:'window.MEMBERS='+open('members.json').read()+'</script>',s);open('index.html','w').write(s)
P
