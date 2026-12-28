Add-Type -AssemblyName System.Drawing
$encoder=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$params=[Drawing.Imaging.EncoderParameters]::new(1)
$params.Param[0]=[Drawing.Imaging.EncoderParameter]::new([Drawing.Imaging.Encoder]::Quality,[long]92)
function Write-WebPreview($source,$destination,$width){
 $image=[Drawing.Image]::FromFile("$pwd\$source")
 $bitmap=[Drawing.Bitmap]::new($width,[int]($width*$image.Height/$image.Width))
 $g=[Drawing.Graphics]::FromImage($bitmap)
 $g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
 $g.DrawImage($image,0,0,$bitmap.Width,$bitmap.Height)
 if($destination.EndsWith('.png')){$bitmap.Save("$pwd\$destination",[Drawing.Imaging.ImageFormat]::Png)}
 else{$bitmap.Save("$pwd\$destination",$encoder,$params)}
 $g.Dispose();$bitmap.Dispose();$image.Dispose()
}
Write-WebPreview 'skittex.png' 'mark.png' 112
foreach($view in 'desktop','detail','mobile'){
 $width=if($view -eq 'mobile'){585}else{1600}
 foreach($i in 0..6){Write-WebPreview "gallery/$view$i.png" "$view$i.jpg" $width}
}
Write-WebPreview 'skittex.png' 'dragon-small.png' 400
Write-WebPreview 'indrajith.jpg' 'founder-i.jpg' 800
Write-WebPreview 'dwarkesh.jpg' 'founder-d.jpg' 940
Write-WebPreview 'bulletin.png' 'bulletin-small.png' 288
foreach($n in 0..6){Write-WebPreview "project$n.jpg" "card$n.jpg" 760}
Write-WebPreview 'home-alive.png' 'home-alive.jpg' 1536
Write-WebPreview 'home-alive.png' 'home-alive-small.jpg' 768
