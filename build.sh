rm -rf ./*.zip &&
git checkout master &&
npm run build &&
powershell Compress-Archive -Path "dist\*" -DestinationPath ".\Webtool_Frontend_DEV.zip" &&
git checkout NXT_QA &&
# git pull origin master &&
# git commit -m "Merging the master with QA" && 
# git push origin NXT_QA &&
npm run build &&
powershell Compress-Archive -Path "dist\*" -DestinationPath ".\Webtool_Frontend_QA.zip" &&
git checkout NXT_UAT &&
# git pull origin NXT_QA &&
# git commit -m "Merging the QA with UAT" && 
# git push origin NXT_UAT &&
npm run build &&
powershell Compress-Archive -Path "dist\*" -DestinationPath ".\Webtool_Frontend_UAT.zip" &&
git checkout NXT_DEMO &&
# git pull origin NXT_UAT &&
# git commit -m "Merging the UAT with DEMO" && 
# git push origin NXT_DEMO &&
npm run build &&
powershell Compress-Archive -Path "dist\*" -DestinationPath ".\Webtool_Frontend_DEMO.zip"
git checkout NXT_PROD &&
# git pull origin NXT_UAT &&
# git commit -m "Merging the UAT with DEMO" && 
# git push origin NXT_DEMO &&
npm run build &&
powershell Compress-Archive -Path "dist\*" -DestinationPath ".\Webtool_Frontend_PROD.zip"
