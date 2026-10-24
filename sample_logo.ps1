Add-Type -AssemblyName System.Drawing
$b = [System.Drawing.Bitmap]::FromFile('C:\Users\jinesh mehta\Downloads\Dreamskates\vivins-skating\public\dreamskate-logo.png')
$colors = @{}
for ($x = 10; $x -lt $b.Width; $x += 10) {
    for ($y = 10; $y -lt $b.Height; $y += 10) {
        $c = $b.GetPixel($x, $y)
        if ($c.A -gt 150) {
            # bucket to nearest 16 to group shades
            $r = [Math]::Round($c.R / 16) * 16
            $g = [Math]::Round($c.G / 16) * 16
            $bl = [Math]::Round($c.B / 16) * 16
            if ($r -gt 255) { $r = 255 }
            if ($g -gt 255) { $g = 255 }
            if ($bl -gt 255) { $bl = 255 }
            $hex = "#{0:X2}{1:X2}{2:X2}" -f $r, $g, $bl
            if (-not $colors.ContainsKey($hex)) { $colors[$hex] = 0 }
            $colors[$hex]++
        }
    }
}
$colors.GetEnumerator() | Sort-Object -Descending Value | Select-Object -First 10 | ForEach-Object {
    Write-Output ("Color: " + $_.Key + " Count: " + $_.Value)
}
$b.Dispose()
