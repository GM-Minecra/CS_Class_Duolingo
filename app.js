const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='kq-datarep-v2',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let S={v:0,xp:0,streak:0,last:'',done:{},badges:[],th:''},L=null,skip=RM?1:0,rc=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const rnd=a=>a[Math.random()*a.length|0];
const nz=s=>s.toLowerCase().replace(/[\s,'’′#_()-]/g,'').replace(/(kib|mib|bits?)$/,'');
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const OK=['Reached target Correct Answer.','exit 0','All tests passed.','Merged to main, no conflicts.','make: Nothing to be done for ‘answer’ (already perfect).','Started Brain.service.'];
const NO=['Segmentation fault (core dumped)','Permission denied','zsh: command not found: answer','cat: answer: No such file or directory','fatal: merge conflict in your brain','Kernel oops: wrong answer at 0xDEADBEEF'];
const LVS=[[0,'nobody'],[60,'guest'],[150,'sudoer'],[300,'maintainer'],[500,'kernel-hacker'],[800,'root']];
const BG=[['first','tux-core','Finish your first lesson'],['perf','zero-warnings','Finish a lesson with no mistakes'],['combo','make-j8','Get 5 correct answers in a row'],['cron','cronie','Reach a 3-day streak'],['ssl','openssl','Finish every Topic 2 lesson'],['hw','lshw','Finish every Topic 3 lesson'],['nix','nixos-btw','Answer the final question'],['all','root-access','Complete every lesson']];
const TH=[['light','catppuccin-latte'],['dark','midnight'],['mocha','catppuccin-mocha'],['gruvbox','gruvbox-dark'],['nord','nord'],['dracula','dracula']];
const BANNER=String.raw`  _                    _                    _   
 | |_____ _ _ _ _  ___| |  __ _ _  _ ___ __| |_ 
 | / / -_) '_| ' \/ -_) |_/ _' | || / -_|_-<  _|
 |_\_\___|_| |_||_\___|_(_)__, |\_,_\___/__/\__|
                             |_|`;
const GRUB=['<span class="mu">GNU GRUB  version 2.12</span>','','<span class="y">*NixOS - Generation 42 (kernel.quest)</span>',' Arch Linux (btw)',' Debian GNU/Linux (stable, very stable)',' Windows Boot Manager <span class="r">[not found]</span>','','<span class="mu">Booting in 2s… press any key to skip.</span>',''];
const LOG=['Started Tux daemon.','Mounted /home/student.','Reached target Data Representation.','Reached target Data Transmission.','Reached target Hardware.','Started the kernel.quest session.'];
// Question format: [type, prompt, answer(s), wrong options, explanation]
// type m = multiple choice | t = type it (___ marks a blank, "a|b" accepts alternatives)
const T=[
{t:'Number systems',p:'~/number-systems',c:'g',L:[
{n:'Registers & overflow',i:'🔢',cmd:'cat /proc/cpuinfo',q:[
['t','A ___ is a high-speed area of memory located within the CPU.','register',0,'A register is a small, ultra-high-speed area of memory inside the CPU. It temporarily stores data during the fetch–decode–execute cycle.'],
['t','The ___ number system is the human-readable number system, which consists of 10 digits.','denary',0,'Denary (base 10) uses the digits 0–9.'],
['t','What would happen if the system tried to store a denary value greater than 255 in an 8-bit register?','overflow error|overflow',0,'Overflow errors occur when a system tries to put a value in a register that is bigger than its capacity. 8 bits can only hold 0–255.'],
['t','An overflow error will most likely cause the computer system to ___.','crash',0,'Overflow errors occur when a value is one bit larger than a register’s capacity, which might cause the system to crash.'],
['t','What is the result of adding 10101010 to 00110011 in binary?','11011101',0,'Add column by column from the right and carry the 1s: 10101010 + 00110011 = 11011101 (170 + 51 = 221).'],
['m','One example of hexadecimal usage is…','Displaying error messages',['Machine code programming','High-level language programming','Designing presentation files'],'Hex shows up in error messages and memory addresses, like the 0x7ffe… you see in a segfault.'],
['m','Which of the following is a benefit of using hexadecimal instead of binary?','Shorter representation on the screen',['Uses less memory space','Faster program execution','Faster data transmission'],'One hex digit stands for 4 bits, so values are much shorter to read and write. The computer still stores the same bits.']]},
{n:'Two’s complement & shifts',i:'➖',cmd:'chmod +x shift.sh',q:[
['t','Convert the following negative denary integer into 8-bit two’s complement: −11','11110101',0,'Start with positive 11 = 00001011. Complement it (11110100), then add 1 to get 11110101.'],
['t','Convert the following positive denary integer into 8-bit two’s complement: 76','01001100',0,'A positive number is just its normal binary. Remember to use all eight bits: 76 = 01001100.'],
['t','What is the new binary number after a 2-bit logical right shift on 00110001?','00001100',0,'In a logical right shift, bits shifted off the right-hand end are lost and zeros are added at the left-hand end.'],
['t','What is the new binary number after a 1-bit logical left shift on 00110001?','01100010',0,'In a logical left shift, bits shifted off the left-hand end are lost and zeros are added at the right-hand end.']]}]},
{t:'Text, sound and images',p:'~/media',c:'b',L:[
{n:'Text & characters',i:'🔤',cmd:'echo $LANG',q:[
['t','Emojis can be represented using the ___ character set.','unicode',0,'ASCII represents English characters, but Unicode can represent every character in every language, including emojis.'],
['t','The ASCII character set was replaced by ___ to fully encompass the languages and alphabets of the world.','unicode',0,'Unicode covers the world’s languages and alphabets.'],
['t','The number of characters that can be represented using ASCII is ___','128',0,'ASCII uses 7 bits, so 2⁷ = 128 characters.'],
['m','What does ASCII stand for?','American standard code for information interchange',['Advanced system code for internet interchange','Automatic standard code for input interpretation','American system code for intelligent instructions'],'ASCII = American Standard Code for Information Interchange.'],
['t','The computer stores ‘A’ using binary as 01000001, so what would be the denary number of ‘B’?','66',0,'01000001 is 65 in denary, so B is 66.'],
['t','Calculate how many bits are needed to store the phrase ‘I love computer’.','120',0,'Each character needs 8 bits and there are 15 characters (spaces count): 8 × 15 = 120 bits.']]},
{n:'Sound',i:'🔊',cmd:'aplay song.wav',q:[
['t','In the physical world, sounds are ___ waves that are constantly changing.','analogue|analog',0,'Data from the physical world is continuously variable and changes in a smooth curve.'],
['m','Which of the following file types is an example of a sound file?','.mp3',['.jpg','.png','.gif'],'.mp3 stores audio. The others are image formats.'],
['m','Digital sounds used by computers are made up of which of the following?','Discrete signals',['Analogue waves','Continuous smooth curves','Random noise'],'Digital sound is a sequence of discrete signals that gives the illusion of a constantly changing sound.'],
['m','The more bits that are used to measure the analogue wave, the…','More accurate the sound, and the bigger the file size will be',['Less accurate the sound, and the bigger the file size will be','More accurate the sound, and the smaller the file size will be','Less accurate the sound, and the smaller the file size will be'],'More bits per measurement means more detail, but also more data to store.'],
['t','The number of bits used to record each measurement during the sampling process is called…','sample resolution|bit depth',0,'Sample resolution is the number of bits used per measurement.'],
['t','The higher the sample rate, and the higher the sample resolution, the more ___ the sound will be, but the file used to save the sound will be much ___.',['accurate','larger|bigger'],0,'More samples and more bits per sample mean a more accurate sound, and a bigger file.']]},
{n:'Images',i:'🖼️',cmd:'convert img.png out.jpg',q:[
['t','All image file types, such as .jpg and .gif, use different ___ methods to store image data as binary.','encoding',0,'Different file types use different encoding methods, but they all store image data as binary.'],
['t','The higher the colour depth, and the higher the resolution, the more data has to be stored. This means that increasing any of these values will ___ the file size.','increase',0,'More bits per pixel or more pixels means more data to store.'],
['t','Calculate how many bits are needed to represent 512 colours in an image.','9',0,'log₂(512) = 9 bits.'],
['t','In images, what is the number of bits per pixel called?','colour depth|color depth',0,'Colour depth is how many bits are used to store the colour of each pixel.'],
['t','Pixel colour values can be represented using hexadecimal. The black colour value is ___ while the white colour value is ___.',['000000','FFFFFF'],0,'Hex colours are RGB pairs: 00 00 00 is no light (black) and FF FF FF is full light (white).'],
['m','What is being described if a picture is said to be 1080 × 720?','Resolution',['Colour depth','Sample rate','Encoding'],'Resolution is the number of pixels in an image, usually written as width × height.']]}]},
{t:'Data storage and compression',p:'~/archives',c:'p',L:[
{n:'Lossy vs lossless',i:'🗜️',cmd:'gzip -d archive.gz',q:[
['t','Two drawbacks of using lossless compression rather than lossy compression are the ___ file size and ___ transmission speed.',['larger|bigger|higher','slower|lower'],0,'Lossless files stay bigger, so they take longer to send.'],
['m','Which of the following does not describe how lossy compression is used to reduce the size of a sound file?','Data will not be removed',['Some data is permanently removed','Quieter or less noticeable sounds can be discarded','The file ends up smaller'],'Lossy compression does permanently remove some data from the original file.'],
['t','In ___ compression, data will not be lost from the original file. After the file has been uncompressed, the result is exactly the same as the original file.','lossless',0,'Lossless: nothing is lost, and decompressing gives back the exact original.'],
['m','Which of the following would be the effect of compressing a movie file using a lossy compression technique?','Decreased file size and quality',['Increased file size and quality','Increased file size, decreased quality','Decreased file size, identical quality'],'Lossy compression permanently removes data, so files are smaller but lower quality.'],
['m','Which of the following does not describe how lossless compression is used to reduce the size of a sound file?','Discards any unnecessary sounds',['Uses an algorithm to store the data differently','Restores the exact original when uncompressed','Keeps all of the original data'],'Lossless compression does not lose any data. It stores the data in a different way.'],
['t','Most compressed file types fall into one of two categories: ___, which loses some data from the file, and ___, which retains all the data but stores it differently.',['lossy','lossless'],0,'Lossy loses data, lossless keeps it all.']]},
{n:'Compression basics',i:'📦',cmd:'tar -czf backup.tar.gz ~/',q:[
['t','State the name of the lossless compression technique that involves encoding ‘runs’ of the same data as a value and a number of repetitions.','run length encoding|rle',0,'Run-length encoding (RLE) finds groups of repeating data and records it once, along with how many times it repeated.'],
['t','Files that have had no compression applied are called ___ files.','raw',0,'Raw files are uncompressed.'],
['t','Compression is normally used for three different file types: sound files, ___ files and video files.','image',0,'Sound, image and video files are the usual candidates.'],
['m','Which of the following is not a benefit of file compression?','Reducing the file quality',['Saving storage space','Increasing data transmission speed','Using less bandwidth'],'Compression can sometimes reduce quality, but that is not an aim of compression.'],
['t','A compression ___ is a simple set of instructions that is applied to a file in order to reduce its size.','algorithm',0,'An algorithm is the set of instructions that shrinks the file.'],
['m','Which of the following is an aim of file compression?','Save storage space',['Increase the file size','Improve the file quality','Make files harder to open'],'Compression reduces a file’s logical size to save storage space and improve processing time.']]},
{n:'Storage maths',i:'💾',cmd:'df -h',q:[
['t','You have a USB flash drive with 16 GiB free space. Approximately how many photographs of 128 KiB in size could the drive hold?','131072',0,'16 × 1024 × 1024 KiB ÷ 128 KiB = 131 072 photos.'],
['t','Calculate the file size of a 3 minute sound file with 44.1 kHz sample rate and 8-bit sample resolution, in kibibytes (KiB).','7751.95|7752|7751.953',0,'3 × 60 × 44100 × 8 bits ÷ 8 gives bytes. Divide by 1024 for KiB: 7751.95 KiB.'],
['t','Calculate the file size of a 50 second sound file with 44.1 kHz sample rate and 8-bit sample resolution, in kibibytes (KiB).','2153|2153.32',0,'50 × 44100 × 8 ÷ 8 = 2 205 000 bytes. Divide by 1024: about 2153 KiB.'],
['t','Calculate the file size of an image with a 2048 × 720 resolution and 256 colour values, in mebibytes (MiB).','1.41|1.406',0,'256 colours = 8-bit depth. 2048 × 720 × 8 bits ÷ 8 = 1 474 560 bytes. Divide by 1024 twice: 1.406 MiB.'],
['m','Which file type from the following will most likely have the largest file size?','1 hour of a movie file',['10 pages of a text file','1 hour of a music file','10 pages of programming code'],'Video holds image and sound data for every second, so it is by far the biggest.'],
['t','1 GiB = 2ˣ bytes. What is x?','30',0,'1 GiB = 1024 × 1024 × 1024 bytes = 2¹⁰ × 2¹⁰ × 2¹⁰ = 2³⁰.']]}]},
{t:'Types and methods of data transmission',p:'~/transmission',c:'b',L:[
{n:'Encryption basics',i:'🔐',cmd:'openssl enc -aes-256-cbc',q:[
['m','Which of the following is true about encryption?','It prevents unauthorised people from understanding the message.',['It stops the message from being sent','It makes the message smaller','It guarantees the message contains no errors'],'Encryption is the process of converting plaintext into ciphertext so that it cannot be understood by unauthorised people.'],
['t','Encryption is a method of converting plaintext into ciphertext. To do this, an encryption ___ will use the encryption key in order to convert the plaintext into ciphertext.','algorithm',0,'The algorithm (like AES) combines the key and the plaintext to produce ciphertext.'],
['t','State the name of the simple encryption algorithm which replaces each individual character in the text with another one from the alphabet.','caesar cipher|caesar',0,'The Caesar cipher shifts every letter along the alphabet. rot13 is the classic Unix example.'],
['m','Which of the following items is not needed to perform the encryption process?','Ciphertext',['Plaintext','An algorithm','An encryption key'],'To encrypt data you need plaintext, an algorithm and an encryption key. Ciphertext is the result, not an input.'],
['t','In an asymmetric encryption method, if a hacker discovered the ___ they would be able to read the encrypted message.','private key',0,'The private key decrypts the data, so it must stay secret (like ~/.ssh/id_ed25519).'],
['t','___ is the protocol responsible for transmitting the encrypted data between the web browser and the website.','HTTPS',0,'HTTPS is HTTP over TLS: the padlock in your browser, and what curl speaks to https:// sites.']]},
{n:'Symmetric vs asymmetric',i:'🔑',cmd:'ssh-keygen -t ed25519',q:[
['t','Both ___ and ___ encryption methods are used for Secure Socket Layer (SSL) and Transport Layer Security (TLS).',['symmetric|asymmetric','asymmetric|symmetric'],0,'SSL/TLS uses both methods: asymmetric to exchange keys safely, symmetric to encrypt the data quickly.'],
['m','A company is hiring a new employee and it decides to send him the contract to sign via the internet. Which encryption method, symmetric or asymmetric, should the company use to make sure that the contract sent to the employee is highly secured?','Asymmetric',['Symmetric'],'Asymmetric encryption is more secure than symmetric because it uses two different keys to encrypt and decrypt data.'],
['m','Moustafa and Lilian are two students working on the same school project. Moustafa wants to send his completed project part to Lilian encrypted using a simple and fast method. Which method of encryption, symmetric or asymmetric, should Moustafa use?','Symmetric',['Asymmetric'],'Symmetric is easier and faster than asymmetric encryption. It uses only one secret key to encrypt and decrypt data.'],
['m','Which of the following is not one of the asymmetric encryption steps?','Both the sender and the receiver exchange the same key.',['The receiver generates two keys (public and private)','The sender uses the receiver’s public key to encrypt the data','The receiver uses its private key to decrypt the data'],'Asymmetric steps: the receiver generates a public and a private key, sends the public key to the sender, the sender encrypts with it and sends the data, and the receiver decrypts with the private key.'],
['m','Which of the following is not one of the symmetric encryption steps?','The sender replaces each letter with another one from the alphabet.',['Both the sender and the receiver exchange the same secret key','The sender encrypts the message with the secret key','The receiver uses the secret key to decrypt the message'],'Symmetric steps: both sides exchange the same secret key, the sender encrypts with it and sends the data, and the receiver decrypts with the secret key.'],
['t','Using the same key to encrypt and decrypt the data creates a problem called ___ as a copy of the secret key should be sent to the receiver to be able to decrypt the encrypted data.','key distribution',0,'Sharing the secret key safely with the receiver is the weak point of symmetric encryption.']]},
{n:'Transmission modes & USB',i:'🔌',cmd:'lsusb',q:[
['t','Using ___ data transmission, data is sent from one device to another in one direction.','simplex',0,'Simplex is one-way only, like a keyboard sending keystrokes to the PC.'],
['m','Which of the following best describes the half-duplex data transmission method?','Data is transmitted in both directions, but one direction at a time.',['Data is transmitted in one direction only','Data is transmitted in both directions at the same time','Data is sent from one device to many devices at once'],'Using half-duplex, data packets travel in both directions between devices, but only one direction at a time (like a walkie-talkie).'],
['t','Using the ___ data transmission method, data packets can be transmitted between devices in both directions at the same time.','full-duplex',0,'Full-duplex allows both directions at once, like a phone call.'],
['t','What is USB short for?','universal serial bus',0,'USB = Universal Serial Bus.'],
['t','To transmit data from a USB flash drive to a computer device, the USB flash drive should be plugged into the computer’s USB ___.','port',0,'The USB port is the socket the drive plugs into (it will show up in lsusb).']]}]},
{t:'Methods of error detection',p:'~/errors',c:'p',L:[
{n:'Detecting errors',i:'🚨',cmd:'dmesg | grep -i error',q:[
['t','Errors can occur during data transmission due to ___, e.g. data loss, data gain and data change.','interference',0,'Interference can lose, add or change bits while the data travels.'],
['m','What is the main purpose of an error detection method?','Maintain the accuracy of the data.',['Make the data transmit faster','Hide the data from hackers','Reduce the size of the data'],'Error detection methods help detect any error that might occur during the transmission of data.'],
['t','Name the error detection method which the following sentence describes: ‘if the two sets of data (the one sent and the one received) are different there’s no way of knowing whether the error occurred when originally sent, or when it was sent back to the sender’.','echo check',0,'In an echo check the data might have arrived correctly but got corrupted on the way back to the sender.'],
['t','Fill in the following blanks with either ‘sender’ or ‘receiver’. In data transmission, the error check process is performed at the ___ side when the echo check method is used, while it takes place at the ___ side if the checksum method is used.',['sender','receiver'],0,'Echo check: the sender compares the echoed data with what it sent. Checksum: the receiver recalculates and compares.'],
['m','Which of the following methods is not used in detecting errors in data transmission?','Check digit',['Checksum','Parity check','Automatic Repeat Query (ARQ)'],'A check digit is used to check whether data is valid on entry, not during transmission.']]},
{n:'ARQ & check digits',i:'📡',cmd:'ping -c 4 localhost',q:[
['m','Which of the following Automatic Repeat Query (ARQ) steps is incorrect?','The receiving computer recalculates the checksum value.',['It uses acknowledgements and timeouts','If no acknowledgement arrives within a certain time, the data package is resent','When the received data contains an error, a request to resend it is sent automatically'],'ARQ uses acknowledgement and timeout. If there is no acknowledgement in time, the package is resent. If the data has an error, a resend request is sent automatically, repeated until the packet arrives error free, a limit is reached or an acknowledgement is received.'],
['t','State the name of the error detection method that uses a system of acknowledgements and timeouts.','automatic repeat query|arq',0,'Automatic Repeat Query (ARQ), a bit like TCP retransmitting lost packets.'],
['t','In an Automatic Repeat Query (ARQ), either a ___ acknowledgement is sent from the receiver to indicate that the data has been successfully received or a ___ acknowledgement is sent to indicate that the data hasn’t been received.',['positive','negative'],0,'Positive acknowledgement = received OK. Negative acknowledgement = not received (or received with errors).'],
['t','Two examples of check digit usages are in an ___ to identify a book in a library and in a ___ to identify an item in a supermarket.',['ISBN','barcode'],0,'ISBNs and barcodes both end in a check digit that validates the number.'],
['m','A check digit is calculated like this: from right to left, multiply each digit by its position, add the results, then divide the total by 11. If the remainder is 0, the code number is valid. Is the code number 2 3 5 1 4 8 valid?','Valid',['Not valid'],'2×6 + 3×5 + 5×4 + 1×3 + 4×2 + 8×1 = 66. 66 ÷ 11 leaves a remainder of 0, so the check digit (8) is valid.']]},
{n:'Parity checks',i:'⚖️',cmd:'xxd -b file.bin',q:[
['t','Using odd parity, what would be the parity bit for the binary number: 1000101?','0',0,'1000101 already has an odd number of 1s (three), so the parity bit is 0 and the parity does not change.'],
['m','Which of the following bytes has been transmitted incorrectly if an odd parity check has been used?','01001011',['11000001','01000000','01001100'],'01001011 contains an even number of 1s (four), so it fails an odd parity check.'],
['m','Which of the following bytes has been transmitted incorrectly if an even parity check has been used?','01001001',['11001001','01001000','01001110'],'01001001 contains an odd number of 1s (three), so it fails an even parity check.']]}]},
{t:'Networking hardware',p:'~/networking',c:'b',L:[
{n:'Routers & packets',i:'📡',cmd:'ip route',q:[
['m','Which of the following is not a role of a router?','They can assign MAC addresses to devices.',['They can connect a LAN to the internet','They can forward packets towards their destination','They can choose the most efficient route for data'],'MAC addresses are assigned to devices by the manufacturer. All the rest are genuine roles of routers.'],
['t','State the name of the network hardware device that is used to connect a Local Area Network (LAN) to the internet.','router',0,'A router connects a LAN to the internet and decides where each packet goes next.'],
['t','If there is more than one ___ to the destination device, the router will attempt to find the most efficient one. This might mean the one with the ___ connection or the one with the least traffic.',['route','fastest'],0,'The router picks the most efficient route: usually the fastest connection or the one with the least traffic.'],
['t','When packets of data are sent from one device to another on a network, the ___ and receiver IP addresses are included in the packet ___.',['sender','header'],0,'Every packet header carries the sender and receiver IP addresses so routers know where to send it.'],
['t','Routers typically have between 4 and 12 ports to connect computers using ___ cables, and many routers also offer ___ connectivity.',['ethernet','wireless'],0,'Routers have wired Ethernet ports and usually Wi-Fi (wireless) as well.']]},
{n:'IP & MAC addresses',i:'🔢',cmd:'ip addr',q:[
['m','Which of the following is a valid IPv4 address?','200.67.53.43',['200.67.53.432','200.53.43'],'An IPv4 address is split into four 8-bit numbers, so each of them has a maximum value of 255.'],
['m','Which of the following is a valid IPv6 address?','0123:4567:89ab:cdef:0123:4567:89ab:cdef',['0123:4567:89ab:gdef:0123:4567:89ab:cdef','0123:89ab:cdef:0123:4567:89ab:cdef'],'An IPv6 address is written as 32 hexadecimal characters (8 groups of 4), using digits 0–9 and letters A–F.'],
['t','How many bits does an IPv4 address consist of?','32',0,'Four 8-bit numbers: 4 × 8 = 32 bits.'],
['t','How many bits does an IPv6 address consist of?','128',0,'Eight groups of 16 bits: 8 × 16 = 128 bits.'],
['m','Which of the following is a valid MAC address?','00:A0:C9:14:C8:29',['00:A0:C9:14:G8:29','00:A0:C9:14:C8','00:A0:C9:14:C8:29:3B'],'MAC addresses are usually written as 12 hexadecimal digits (digits 0–9 and letters A–F).'],
['t','A MAC address is 48 bits long and is usually written in hexadecimal. The first 24 bits of the address are the ___ code and the second 24 bits are an automatically generated ___ number unique to that device.',['manufacturer','serial'],0,'The first half identifies the manufacturer, the second half is a serial number unique to the device.']]}]},
{t:'Storage and memory',p:'~/storage',c:'p',L:[
{n:'Cloud storage',i:'☁️',cmd:'rsync -avz ~/docs cloud:',q:[
['t','A group of students are creating a presentation for their school project. They need to be able to edit the same presentation simultaneously from home. Which storage would be most suitable for them to store their presentation, local storage or cloud storage?','cloud storage|cloud',0,'With cloud storage, users can log in and access their data from any computer with an internet connection, and can potentially work on the same files at the same time.'],
['t','Data can be stored in cloud storage as well as on local storage. State which one needs an internet connection to be able to access the data stored.','cloud storage|cloud',0,'Cloud storage needs an internet connection. Local storage does not.'],
['t','State the type of computer that is located on the internet and used to store data in cloud storage systems.','server',0,'Cloud data is kept on servers owned by the storage provider.']]},
{n:'Secondary storage',i:'💽',cmd:'lsblk',q:[
['t','Which type of secondary storage has no moving parts?','solid-state|flash|ssd|solid state drive',0,'Solid-state (flash) storage has no moving parts, unlike an HDD.'],
['m','Solid-state (flash) memory uses logic gates to control the flow of electrons on a chip. Which of the following logic gates is most used by modern solid-state storage?','NAND',['NOR','AND','XOR'],'Older devices use NOR flash technology, while more modern devices use NAND flash technology.'],
['t','Identify the type of secondary storage that uses a laser to create and read ‘pits’ and ‘lands’.','optical storage|optical',0,'CDs, DVDs and Blu-ray discs are optical storage: a laser reads the pits and lands.'],
['m','Which of the following is an example of magnetic storage?','HDD',['SSD','DVD','USB flash drive'],'A HDD (hard disk drive) is an example of magnetic storage.'],
['m','Which of the following is not an example of secondary storage?','ROM',['HDD','DVD','CD'],'ROM is an example of primary storage. The rest are secondary storage devices or media.']]},
{n:'Primary memory',i:'🧠',cmd:'free -h',q:[
['t','___ is a system that allows a computer’s operating system to use secondary storage as though it were RAM.','virtual memory',0,'Virtual memory lets the OS use part of secondary storage as if it were extra RAM (like swap on Linux).'],
['t','The contents of primary storage can be ___ accessed by the CPU, which makes it ___ than secondary storage.',['directly','faster'],0,'The CPU can access primary storage directly, which is faster than going through secondary storage.'],
['t','When the CPU tries to read data from a memory location, it will first check if it exists in ___ memory. If it does, it will access the data from there. If the data does not exist there, it will be accessed from the comparatively slower ___.',['cache','RAM'],0,'The CPU checks the fast cache first, and only falls back to the slower RAM if the data is not there.']]}]},
{t:'Input devices',p:'~/input',c:'y',L:[
{n:'Input devices',i:'⌨️',cmd:'xinput list',q:[
['t','A sportswear manufacturer is currently using barcodes to store the details of its products. The new manager of the manufacturer is trying to find another technology, which can store more data than the traditional barcode and also allow customers to automatically visit the manufacturer’s website to see more details about their products. State which technology the manager should use.','qr code|qr codes',0,'QR codes store more data than a barcode and can link straight to a website.'],
['t','Lilian is doing her school project. For her project, she needs to scan all sides of a physical toy character. State which input device she should use for the scan process.','3d scanner|3d scanners',0,'A 3D scanner captures all sides of a physical object.'],
['m','Which of the following is not an advantage of a barcode scanner?','Suitable for inputting text from a book page.',['Quicker than typing the barcode number manually','More accurate than typing the barcode number manually','Can be used to input product details at a checkout'],'A barcode scanner is quicker and more accurate than typing the number in manually, but it cannot be used to input pieces of text from a book or other material.'],
['m','Both the optical mouse and touch screen are examples of ...','Pointing devices.',['Output devices.','Storage devices.','Text input devices.'],'Both are pointing devices because they are used to control a cursor or pointer on screen.'],
['m','Which of the following is the most suitable device used to input letters and numbers into a computer?','Keyboard',['Microphone','Optical mouse','Barcode scanner'],'A keyboard is designed to input letters and numbers.'],
['t','A ___ is an input device used in airports to copy the data from a passport and input it into the computer for processing.','2d scanner',0,'A 2D scanner copies the page of a passport into the computer.'],
['t','A ___ is an input device used to record sound for playback.','microphone',0,'A microphone records sound so it can be played back later.']]}]},
{t:'The CPU',p:'~/cpu',c:'r',L:[
{n:'CPU performance',i:'⚙️',cmd:'lscpu',q:[
['m','Which of these options explains why having multiple cores increases the CPU performance?','Several instructions can be performed simultaneously.',['The clock speed is permanently doubled','The CPU needs less cache memory','The CPU generates no heat'],'Increasing the number of cores lets the CPU work on several instructions at the same time. Modern CPUs usually have between 2 and 16 cores.'],
['t','When talking about clock speed, how can we express that a CPU can perform 3 billion cycles per second?','3 ghz',0,'1 GHz is one billion cycles per second, so 3 billion cycles per second is 3 GHz.'],
['t','The clock speed is one factor that affects the CPU performance. Increasing the clock speed will increase the CPU performance. However, this will generate more ___ and use more ___.',['heat','energy'],0,'A faster clock makes the CPU hotter and hungrier for power.'],
['t','The ___ is a general purpose register used by the Arithmetic Logic Unit (ALU) to temporarily store the result of its calculations.','acc|accumulator',0,'The ACC (accumulator) holds the ALU’s intermediate results.']]}]},
{t:'Boss level',p:'/usr/share/distros',c:'r',L:[
{n:'The final question',i:'❄️',cmd:'neofetch',q:[
['m','Which is the best Linux distro?','NixOS',['Ubuntu','Arch (btw)','Debian'],'Declarative configs, atomic rollbacks and reproducible builds. It was always NixOS. ❄️']]}]}];
const LS=[],pad=n=>String(n).padStart(2,'0');
T.forEach((t,ti)=>t.L.forEach(l=>{l.id=LS.length;l.ti=ti;l.f=pad(l.id+1)+'-'+l.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.sh';LS.push(l)}));
try{
 const raw=localStorage.getItem(KEY);
 if(raw)Object.assign(S,JSON.parse(raw));
 else{const o=JSON.parse(localStorage.getItem('kq-datarep-v1')||'{}');if(o.done&&o.done[8]){o.done[14]=o.done[8];delete o.done[8]}Object.assign(S,o)}
}catch(e){}
if(!S.v){if(S.done[14]){S.done[LS.length-1]=S.done[14];delete S.done[14]}S.v=3;save()}
const bl=(x,n=10)=>{const f=Math.round(Math.max(0,Math.min(1,x))*n);return '█'.repeat(f)+'░'.repeat(n-f)};
const lvl=()=>{let i=0;LVS.forEach((l,j)=>{if(S.xp>=l[0])i=j});return i};
const RT=document.documentElement;
const curTh=()=>RT.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const thName=()=>(TH.find(t=>t[0]==curTh())||TH[0])[1];
if(S.th)RT.dataset.theme=S.th;
const ART=String.raw`    .--.
   |o_o |
   |:_/ |
  //   \ \
 (|     | )
/'\_   _/'\
\___)=(___/`;
const star=l=>{const s=S.done[l.id];return s?'★'.repeat(s)+'☆'.repeat(3-s):'···'};
const pb=(x,c,n=10)=>`<span class="pb ${c}">${'<i class="on"></i>'.repeat(Math.round(x*n))+'<i></i>'.repeat(n-Math.round(x*n))}</span>`;
const nextL=()=>LS.find(x=>!S.done[x.id]);

// ---- virtual filesystem: ~ / topic dirs / lesson dirs / lesson scripts ----
const README=`kernel.quest: a study game for Computer Science
Topic 1 (Data Representation), Topic 2 (Data Transmission) and Topic 3 (Hardware)

Every lesson is a shell script. Find one, run it, answer the prompts.

  next            continue with your next lesson
  run 7           start lesson 7 from anywhere (or click it on the right)
  ls / cd FOLDER  browse the folders like a real shell
  ./SCRIPT.sh     run a script from the current folder

Tab completes names and shows suggestions. Type help for every command.`;
const NIX=`{ pkgs, ... }: {
  # the best distro, as proven by the boss level
  environment.systemPackages = with pkgs; [ tux neovim ];
}`;
const GRP=[['topic1-data-representation','Topic 1 · Data Representation',[0,1,2]],['topic2-data-transmission','Topic 2 · Data Transmission',[3,4]],['topic3-hardware','Topic 3 · Hardware',[5,6,7,8]],['bonus','Bonus level',[9]]];
const FS={n:'~',d:1,c:[]};
GRP.forEach(([n,,ix])=>{
 const g={n,d:1,c:[],par:FS};FS.c.push(g);
 ix.forEach(i=>{const t=T[i],d={n:pad(i+1)+'-'+t.p.split('/').pop(),d:1,c:[],par:g};g.c.push(d);t.L.forEach(l=>{const f={n:l.f,l,par:d};l.node=f;d.c.push(f)})});
});
FS.c.push({n:'README.md',par:FS,txt:README},{n:'.config.nix',par:FS,txt:NIX});
let cwd=FS,prev=FS,hi=0;const H=[];
const pth=n=>n.par?pth(n.par)+'/'+n.n:'~';
function child(n,s){
 const c=n.c.find(x=>x.n==s);if(c)return c;
 const p=n.c.filter(x=>x.n.startsWith(s));if(p.length==1)return p[0];
 if(!p.length&&s.length>1){const q=n.c.filter(x=>x.n.includes(s));if(q.length==1)return q[0]}
 return null;
}
function res(p){
 let n=cwd;
 if(p=='~')return FS;
 if(p.startsWith('~/')){n=FS;p=p.slice(2)}
 else if(p.startsWith('/home/student')){n=FS;p=p.slice(13)}
 else if(p[0]=='/')return null;
 for(const s of p.split('/')){
  if(!s||s=='.')continue;
  if(s=='..'){n=n.par||n;continue}
  if(!n.d)return null;
  n=child(n,s);if(!n)return null;
 }
 return n;
}

// ---- terminal I/O ----
const OUT=$('#out'),TTY=$('#tty'),IN=$('#in'),WIN=$('#win');
function out(h,c,d){const e=document.createElement('div');e.className='l'+(c?' '+c:'');e.innerHTML=h;if(d)e.style.animationDelay=d+'s';OUT.append(e);TTY.scrollTop=TTY.scrollHeight;return e}
const err=m=>{rc=rc||1;out(`<span class="r">${m}</span>`)};
const tm=()=>new Date().toLocaleTimeString([],{hour12:false});
const IC={
 os:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="3.2" r="2.1" fill="currentColor"/><circle cx="4.4" cy="16.4" r="2.1" fill="currentColor"/><circle cx="19.6" cy="16.4" r="2.1" fill="currentColor"/></svg>',
 home:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',
 py:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8 2 8 3.8 8 3.8V6h4v1H5.5S3 6.8 3 11s2.2 4 2.2 4H7v-2.2S6.9 10.5 9.6 10.5h4.3s2.1 0 2.1-2.1V4.1S16.3 2 12 2zM9.5 3.5a.8.8 0 110 1.6.8.8 0 010-1.6z"/><path fill="currentColor" d="M12 22c4 0 4-1.8 4-1.8V18h-4v-1h6.5S21 17.2 21 13s-2.2-4-2.2-4H17v2.2S17.1 13.5 14.4 13.5h-4.3S8 13.5 8 15.6v4.3S7.7 22 12 22zm2.5-1.5a.8.8 0 110-1.6.8.8 0 010 1.6z"/></svg>',
 clk:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'};
const sg=(c,h)=>`<span class="sg ${c}">${h}</span>`;
function dirLabel(){const a=[];let n=cwd;while(n.par){a.unshift(n.n);n=n.par}return a.length?'~/'+a.map((x,i)=>i<a.length-1?x.slice(0,6):x).join('/'):'~'}
const st=()=>{$('#st').textContent=L?'HP '+'♥'.repeat(L.hp)+'♡'.repeat(5-L.hp)+' ['+bl(L.right/L.tot)+']':S.xp+' xp · '+LVS[lvl()][1]};
function setPrompt(){
 const stt=sg('s3',rc?`<span class="r">✘ ${rc}</span>`:'<span class="g">✔</span>');
 $('#pi').innerHTML='<span class="br">╭</span>'+sg('s1 f',IC.os)+(L?sg('s2',`▶ ./${L.l.f}`)+'<span class="fill"></span>'+stt+sg('s2 cn',`${Math.min(L.right+1,L.tot)}/${L.tot} <span class="hp">${'♥'.repeat(L.hp)}</span>`):sg('s2',IC.home+' '+dirLabel())+'<span class="fill"></span>'+stt+sg('s2 cn',IC.py+' miniconda3'))+sg('s1',IC.clk+' <span class="clk">'+tm()+'</span>');
 $('#ps').textContent=L?(L.qs[0][0]=='m'?'#? ':'› '):'';
 $('#ttl').textContent='student@kernel.quest: '+pth(cwd)+(L?' — ./'+L.l.f:'');
 st();pane();ghost();TTY.scrollTop=TTY.scrollHeight;
}
const echo=v=>out(`<div class="pline">${$('#pi').innerHTML}</div><div class="cmdl"><span class="br">╰</span><span class="g">${esc($('#ps').textContent)}</span>${esc(v)}</div>`,'echo');
const nm=(x,pre='')=>x.d?`<span class="d nm" data-c="cd ${pre}${x.n}">${x.n}</span>`:x.l?`<span class="x nm" data-c="./${pre}${x.n}">${x.n}</span>`:`<span class="nm" data-c="cat ${pre}${x.n}">${x.n}</span>`;

// ---- pinned neofetch + progress pane (always visible) ----
function nfBody(){
 const li=lvl(),nx=LVS[li+1],done=LS.filter(l=>S.done[l.id]).length,stars=LS.reduce((n,l)=>n+(S.done[l.id]||0),0);
 const row=(g,c,k,v,i)=>`<div class="nr" style="animation-delay:${i*.05}s"><span class="${c}">${g}</span> <b>${k}</b> ${v}</div>`;
 const art=ART.split('\n').map((l,i)=>i<5?`<span class="ag">${esc(l)}</span>`:`<span class="y">${esc(l)}</span>`).join('\n').replace('o_o','<b class="w">o_o</b>').replace(':_/','<b class="y">:_/</b>');
 const R=[['❄','bl','OS','kernel.quest (NixOS btw)'],['▣','pp','Host','Your Brain (rev. 1.0)'],['⚙','cn','Kernel','6.1.0-nixos'],['⏱','y','Uptime',`${S.streak} day${S.streak==1?'':'s'}`],['▤','g','Packages',`${S.badges.length} (pacman), ${done}/${LS.length} (lessons)`],['❯','g','Shell','zsh 5.9 + powerlevel10k'],['▭','bl','Terminal','tty1 · JetBrains Mono'],['✿','pp','Theme',thName()],['♛','y','Rank',LVS[li][1]],['✦','bl','XP',pb(nx?(S.xp-LVS[li][0])/(nx[0]-LVS[li][0]):1,'x')+` ${S.xp}/${nx?nx[0]:S.xp}`],['★','y','Stars',`${stars}/${LS.length*3}`]];
 return `<div class="nf"><pre class="art">${art}</pre><div class="ni"><div class="nr"><b class="gt">student</b><span class="mu">@</span><b class="gt">kernel.quest</b></div><div class="hr"></div>${R.map((r,i)=>row(r[0],r[1],r[2].padEnd(9),r[3],i+1)).join('')}<div class="pal">${['er','wa','ok','cy','in','pu','fg','mu'].map(x=>`<i style="background:var(--${x})"></i>`).join('')}</div><div class="grad"></div></div></div>`;
}
let psig='';
function pane(){
 const sig=JSON.stringify([S.xp,S.streak,S.done,S.badges,thName(),L&&L.l.id]);
 if(sig==psig)return;psig=sig;
 const el=$('#pane'),keep=el.scrollTop,done=LS.filter(l=>S.done[l.id]).length,nxt=nextL();
 let h='<div class="pt">─ neofetch ─</div>'+nfBody()+`<div class="hr"></div><div class="nr"><b class="gt">Progress</b> ${pb(done/LS.length,'',16)} ${done}/${LS.length}</div>`;
 GRP.forEach(g=>{
  h+=`<div class="gh">${g[1]}</div>`;
  g[2].forEach(i=>{
   const t=T[i],d=t.L.filter(l=>S.done[l.id]).length;
   h+=`<div class="dh">${pad(i+1)} ${t.p.split('/').pop()} ${pb(d/t.L.length,'t',t.L.length*2)} ${d}/${t.L.length}</div>`+t.L.map(l=>{
    const s=S.done[l.id],run=L&&L.l==l,c=run?' cur':s?' done':nxt==l?' nx':'';
    return `<button class="lr${c}" data-run="${l.id+1}"><span class="mk">${run?'▶':s?'✔':nxt==l?'◀':'○'}</span><span class="st">${star(l)}</span><span class="no">${pad(l.id+1)}</span><span>${esc(l.n)}</span></button>`}).join('');
  });
 });
 h+='<div class="mu hint"># click a lesson to run it, or type next / run N</div>';
 el.innerHTML=h;el.scrollTop=keep;
 const f=el.querySelector('.cur,.nx');
 if(f){const a=f.offsetTop,b=a+f.offsetHeight;if(a<el.scrollTop||b>el.scrollTop+el.clientHeight)el.scrollTop=Math.max(0,a-el.clientHeight/3)}
}

// ---- shell commands ----
const CM={next:'continue with your next lesson',run:'start a lesson by number or name',lessons:'numbered list of every lesson',ls:'list folders and lessons',cd:'enter a folder',pwd:'where am i',cat:'read a file or lesson info',tree:'folder tree',clear:'clear the screen',neofetch:'profile and progress',pacman:'achievements (pacman -Q)',theme:'change colour theme',history:'previous commands',whoami:'who am i',echo:'print text',zsh:'run a script',help:'show every command',exit:'leave a lesson'};
const HELP=[['next','continue with your next lesson'],['run N','start lesson N by number or name (see lessons)'],['lessons','numbered list of every lesson'],['ls [-l] [-a]','list folders and lessons'],['cd FOLDER','enter a folder (cd .. goes up, cd ~ goes home)'],['pwd','print the working directory'],['cat FILE','read a file or a lesson’s info'],['tree','the whole folder tree'],['./SCRIPT.sh','run a script (zsh SCRIPT.sh works too)'],['clear','clear the screen (or Ctrl+L)'],['neofetch','profile snapshot (it is pinned on the right too)'],['pacman -Q','list your achievements'],['theme [name]','change the colour theme (theme list)'],['history','commands you typed before'],['exit','leave a running lesson (or Ctrl+C)']];
const tree=(n,pre='')=>n.c.filter(x=>x.n[0]!='.').map((x,i,a)=>{const z=i==a.length-1;return pre+(z?'└── ':'├── ')+(x.d?`<span class="d">${x.n}</span>`:x.l?`<span class="x">${x.n}</span> <span class="y">${star(x.l)}</span>`:x.n)+'\n'+(x.d?tree(x,pre+(z?'    ':'│   ')):'')}).join('');
function ls(a){
 const fl=a.filter(x=>x[0]=='-').join(''),ps=a.filter(x=>x[0]!='-'),n=ps.length?res(ps[0]):cwd;
 if(!n)return err(`ls: cannot access '${esc(ps[0])}': No such file or directory`);
 if(!n.d)return out(nm(n));
 const pre=ps.length?ps[0].replace(/\/?$/,'/'):'',it=n.c.filter(x=>fl.includes('a')||x.n[0]!='.');
 if(!it.length)return;
 if(fl.includes('l')){
  const r=(p,s,i,x)=>`<span class="mu">${p}</span>  <span class="y">${s}</span>  <span class="mu">${i.padEnd(13)}</span>${x}`;
  return out(`total ${it.length}\n`+it.map(x=>x.d?r('drwxr-xr-x','···',x.c.length+' items',nm(x,pre)):x.l?r('-rwxr-xr-x',star(x.l),x.l.q.length+' questions',nm(x,pre)):r('-rw-r--r--','···',x.txt.length+' bytes',nm(x,pre))).join('\n'),'pre');
 }
 out(it.map(x=>nm(x,pre)).join(''),'ls');
}
function theme(a){
 if(a=='list')return out(TH.map(t=>`<span class="pp">${t[1]}</span>`).join('  '));
 const t=a?TH.find(x=>x[0]==a||x[1]==a||x[1].includes(a)):TH[(TH.findIndex(x=>x[0]==curTh())+1)%TH.length];
 if(!t)return err(`theme: unknown theme '${esc(a)}' (try: theme list)`);
 S.th=t[0];RT.dataset.theme=t[0];save();out(`theme set to <b class="pp">${t[1]}</b>`);
}
function nextUp(){
 const n=nextL();
 return n?`<span class="mu"># next up:</span> <span class="x nm" data-c="next">next</span> <span class="mu">→ ${pad(n.id+1)} ${esc(n.n)}</span>`:'<span class="g"># every lesson complete. you are root.</span>';
}
function lessonsCmd(){
 let h='';
 GRP.forEach(g=>{h+=`<span class="pp">${g[1]}</span>\n`;g[2].forEach(i=>T[i].L.forEach(l=>{h+=`  <span class="x nm" data-c="run ${l.id+1}">${pad(l.id+1)}</span>  <span class="y">${star(l)}</span>  ${esc(l.n)} <span class="mu">· ${l.q.length} questions</span>\n`}))});
 out(h+'<span class="mu"># type run N, click a number, or just type next</span>','pre');
}
function launch(l){
 if(cwd!=l.node.par){cwd=l.node.par;out(`<span class="mu"># cd ${pth(cwd)}</span>`)}
 start(l);
}
function runCmd(arg){
 if(!arg)return err('run: which lesson? try: run 3 (see lessons)');
 const a=arg.toLowerCase(),l=/^\d+$/.test(a)?LS[+a-1]:LS.find(x=>x.f.includes(a)||x.n.toLowerCase().includes(a));
 if(!l)return err(`run: no such lesson: ${esc(arg)} (type lessons)`);
 launch(l);
}
function exec(p){
 const n=res(p);
 if(!n)return err(`zsh: no such file or directory: ${esc(p)}`);
 if(n.d)return err(`zsh: permission denied: ${esc(p)}`);
 if(n.l)return start(n.l);
 err(`zsh: permission denied: ${esc(p)}`);
}
function cmd(t){
 const c=t[0],a=t.slice(1);
 switch(c){
  case 'help':return out(HELP.map(h=>`<span class="x">${h[0].padEnd(16)}</span>${h[1]}`).join('\n')+'\n<span class="mu">Tab completes and suggests · → accepts the grey suggestion · ↑/↓ history · click any name to run it</span>','pre');
  case 'next':{const n=nextL();return n?launch(n):out('<span class="g">every lesson complete. you are root.</span>')}
  case 'run':case 'start':case 'go':return runCmd(a.join(' '));
  case 'lessons':return lessonsCmd();
  case 'ls':return ls(a);
  case 'cd':{
   const n=a[0]=='-'?prev:a[0]?res(a[0]):FS;
   if(!n)return err(`cd: no such file or directory: ${esc(a[0])}`);
   if(!n.d)return err(`cd: not a directory: ${esc(a[0])}`);
   prev=cwd;cwd=n;return;
  }
  case 'pwd':return out('/home/student'+pth(cwd).slice(1));
  case 'cat':{
   if(!a[0])return err('cat: missing file operand (try: cat README.md)');
   const n=res(a[0]);
   if(!n)return err(`cat: ${esc(a[0])}: No such file or directory`);
   if(n.d)return err(`cat: ${esc(a[0])}: Is a directory`);
   if(n.txt)return out(esc(n.txt),'pre');
   const l=n.l;
   return out(esc(`#!/usr/bin/env zsh\n# lesson : ${l.n}\n# topic  : ${T[l.ti].t}\n# needs  : ${l.cmd}\n# quiz   : ${l.q.length} questions\n# best   : ${star(l)}`),'pre');
  }
  case 'tree':{const n=a[0]?res(a[0]):cwd;if(!n||!n.d)return err(`tree: ${esc(a[0]||'')}: error opening dir`);return out(`<span class="d">${pth(n)}</span>\n`+tree(n),'pre')}
  case 'clear':OUT.innerHTML='';return;
  case 'neofetch':return out(`<div class="nfbox"><span class="nft">neofetch</span>${nfBody()}</div>`);
  case 'pacman':
   if(a[0]!='-Q'&&a[0]!='-Qs')return err('error: only -Q is installed in this kernel');
   return out(BG.map(b=>{const h=S.badges.includes(b[0]);return`<span class="${h?'g':'mu'}">${h?'local':'extra'}/${b[1]}</span> <span class="mu">— ${b[2]}</span>`}).join('\n'),'pre');
  case 'theme':return theme(a[0]);
  case 'history':return out(H.map((h,i)=>` ${String(i+1).padStart(3)}  ${esc(h)}`).join('\n'),'pre');
  case 'whoami':return out('student');
  case 'echo':return out(esc(a.join(' ')).replace(/\$USER/g,'student').replace(/\$HOME/g,'/home/student').replace(/\$SHELL/g,'/bin/zsh'));
  case 'bash':case 'sh':case 'zsh':return a[0]?exec(a[0]):out('zsh 5.9 + powerlevel10k. You are already in it 🐧');
  case 'exit':case 'logout':return out('logout… just kidding, closing the tab is your job.');
  case 'sudo':return err('student is not in the sudoers file. This incident will be reported.');
  case 'rm':return err('rm: it is dangerous to operate recursively on “/”');
  case 'vim':case 'vi':case 'nano':case 'emacs':return out(`${c}: not installed. Real hackers use cat.`);
  case 'nixos-rebuild':return out('building the system… done. NixOS is, indeed, the answer. ❄️');
 }
 if(c.includes('/'))return exec(c);
 const hit=cwd.c&&cwd.c.find(x=>x.n==c);
 err(`zsh: command not found: ${esc(c)}`+(hit&&hit.l?` <span class="mu">(did you mean ./${esc(c)} ?)</span>`:/^\d+$/.test(c)?` <span class="mu">(did you mean run ${esc(c)} ?)</span>`:''));rc=127;
}
function run(line){
 for(const seg of line.split('&&')){const t=seg.trim().split(/\s+/).filter(Boolean);if(!t.length)continue;cmd(t);if(L)break}
}

// ---- Tab completion, menu and grey suggestions ----
const cpf=(a,b)=>{let i=0;while(a[i]&&a[i]==b[i])i++;return a.slice(0,i)};
function cands(v){
 const sp=v.lastIndexOf(' '),head=v.slice(0,sp+1),w=v.slice(sp+1),c=head?v.trim().split(/\s+/)[0]:'',lw=w.toLowerCase();
 let list=[];
 if(!head&&!w.includes('/')&&!/^[.~]/.test(w)){
  list=Object.keys(CM).filter(k=>k.startsWith(w)).map(k=>({s:k,d:CM[k]}));
 }else if(c=='run'||c=='start'||c=='go'){
  const num=/^\d+$/.test(w);
  list=LS.filter(l=>!w||(num?String(l.id+1).startsWith(w)||pad(l.id+1).startsWith(w):l.f.includes(lw)||l.n.toLowerCase().includes(lw))).map(l=>({s:pad(l.id+1),d:l.n+' '+star(l)}));
  const n=nextL();if(n)list.sort((x,y)=>(y.s==pad(n.id+1))-(x.s==pad(n.id+1)));
 }else if(c=='theme'){
  list=TH.map(t=>({s:t[0]=='dark'||t[0]=='light'?t[1]:t[0],d:'theme'})).concat([{s:'list',d:'show all themes'}]).filter(x=>x.s.startsWith(w));
 }else if(c=='pacman'){
  list=[{s:'-Q',d:'list achievements'}].filter(x=>x.s.startsWith(w));
 }else{
  const dp=w.slice(0,w.lastIndexOf('/')+1),base=w.slice(dp.length).toLowerCase(),d=dp?res(dp):cwd;
  if(d&&d.d){
   const it=d.c.filter(x=>(x.n[0]!='.'||base[0]=='.')&&(c!='cd'||x.d));
   let m=it.filter(x=>x.n.toLowerCase().startsWith(base));
   if(!m.length&&base.length>1)m=it.filter(x=>x.n.toLowerCase().includes(base));
   list=m.map(x=>({s:dp+x.n+(x.d?'/':''),d:x.d?'folder':x.l?`lesson · ${x.l.q.length} questions · ${star(x.l)}`:'file'}));
  }
 }
 return {head,w,c,list};
}
let GH={t:'',src:''},TS=null;
const atEnd=()=>IN.selectionStart==IN.value.length;
function ghost(){
 const v=IN.value;let t='',src='';
 if(!L){
  if(!v){t=nextL()?'next':'lessons';src='h'}
  else{
   const h=[...H].reverse().find(x=>x.startsWith(v)&&x.length>v.length);
   if(h){t=h.slice(v.length);src='h'}
   else{
    const {w,c,list}=cands(v);
    if(w&&list.length&&list[0].s.toLowerCase().startsWith(w.toLowerCase())){t=list[0].s.slice(w.length);src='c'}
    else if(!w&&c=='run'&&nextL()){t=pad(nextL().id+1);src='c'}
   }
  }
 }
 GH={t,src};$('#gh').innerHTML='<span class="gi">'+esc(v)+'</span>'+esc(t);
}
function menuHide(){TS=null;const m=$('#menu');if(m)m.remove()}
function menuShow(){
 let m=$('#menu');if(!m){m=document.createElement('div');m.id='menu';$('#pl').append(m)}
 m.innerHTML=TS.list.map((x,i)=>`<span class="mi" data-i="${i}"><b>${esc(x.s)}</b> <span class="mu">${esc(x.d)}</span></span>`).join('');
 TTY.scrollTop=TTY.scrollHeight;
}
function applyTab(){
 const x=TS.list[TS.i];IN.value=TS.head+x.s;TS.val=IN.value;
 $$('#menu .mi').forEach((e,i)=>e.classList.toggle('on',i==TS.i));ghost();
}
function tab(back){
 if(TS&&TS.val==IN.value){TS.i=(TS.i+(back?-1:1)+TS.list.length)%TS.list.length;return applyTab()}
 const v=IN.value,{head,w,list}=cands(v);
 if(!list.length)return;
 if(list.length==1){menuHide();IN.value=head+list[0].s+(list[0].s.endsWith('/')?'':' ');ghost();return}
 const p=list.map(x=>x.s).reduce(cpf);
 if(p.length>w.length){menuHide();IN.value=head+p;ghost();return}
 TS={head,list,i:0,val:null};menuShow();applyTab();
}

// ---- lessons ----
function start(l){
 L={l,qs:l.q.slice(),tot:l.q.length,hp:5,right:0,mist:0,combo:0,max:0,xp:0,redo:0,msg:0};
 out(`<span class="mu"># ${esc(l.n)} · ${l.q.length} questions · uses: ${esc(l.cmd)}\n# you have 5 HP. type exit (or Ctrl+C) to quit</span>`,'pre');
 printQ();
}
function printQ(){
 const [k,p,a,o]=L.qs[0];
 out(`<span class="mu"># question ${Math.min(L.right+1,L.tot)}/${L.tot}</span>`);
 if(k=='m'){
  L.opts=shuf([a,...o]);
  out(`<span class="g">›</span> ${p}`,'pr');
  L.opts.forEach((x,i)=>out(`<span class="y">${i+1})</span> ${x}`,'op'));
  out('<span class="mu">type the number of your answer</span>');
 }else{
  const A=[].concat(a),s=p.split('___');
  out(`<span class="g">›</span> `+(s.length>1?s.map((x,i)=>x+(i<s.length-1?`<b class="cn">____${A.length>1?'('+(i+1)+')':''}</b>`:'')).join(''):p),'pr');
  if(A.length>1)out(`<span class="mu">${A.length} blanks: answer them in order, separated by ;</span>`);
 }
 setPrompt();
}
function lessonInput(v){
 const s=v.trim();if(!s)return;
 if(['exit','quit',':q','q!'].includes(s)){out('<span class="mu">^C  lesson aborted, nothing saved</span>');L=null;return}
 const [k,p,a,o,w]=L.qs[0];let ok,sho;L.msg=0;
 if(k=='m'){
  const i=+s;if(!/^\d+$/.test(s)||!L.opts[i-1])return out(`<span class="r">?</span> type a number from 1 to ${L.opts.length}`);
  ok=L.opts[i-1]==a;sho=a;
 }else{
  const A=[].concat(a);let P=s.split(';').map(x=>x.trim()).filter(Boolean);
  if(A.length>1&&P.length<A.length)P=s.split(/[\s,]+/);
  ok=A.length==P.length&&A.every((x,i)=>x.split('|').map(nz).includes(nz(P[i])));
  sho=A.map(x=>x.split('|')[0]).join('  ·  ');
  L.msg=/^sudo\b/i.test(s)?'sudo: you are not in the sudoers file. This incident will be reported.':/\brm\s+-rf/i.test(s)?'rm: it is dangerous to operate recursively on “/”':0;
 }
 if(ok){L.right++;L.combo++;L.max=Math.max(L.max,L.combo);const g=10+(L.combo>2?5:0);L.xp+=g;zap('+'+g+' xp'+(L.combo>2?' ×'+L.combo+' combo':''))}
 else{L.hp--;L.mist++;L.combo=0;L.redo=1}
 WIN.classList.remove('okf','sk');void WIN.offsetWidth;WIN.classList.add(ok?'okf':'sk');
 out(ok?`[<b class="g">  OK  </b>] ${rnd(OK)}`:`<span class="r">[FAILED]</span> ${L.msg||rnd(NO)}`);
 if(!ok)out(`expected: <b class="g">${sho}</b>`);
 out(`<span class="mu">NOTE: ${w}</span>`);
 const q=L.qs.shift();if(L.redo)L.qs.push(q);L.redo=0;
 if(L.hp<=0)return fail();
 if(!L.qs.length)return fin();
 out('');printQ();
}
function fail(){
 out(`<span class="r">Kernel panic - not syncing: out of HP (0/5)\nCPU: 0 PID: 1 Comm: student Not tainted 6.1.0-kernel.quest #1\nHardware name: Your Brain (rev. ${L.mist})\nCall Trace:\n &lt;TASK&gt;\n dump_stack_lvl+0x4d/0x6b\n panic+0x2f1/0x31f\n wrong_answer+0x1f/0x90 [${L.l.f}]\n read_the_explanations+0x00/0x00\n &lt;/TASK&gt;\n---[ end Kernel panic - not syncing: out of HP ]---</span>`,'pre');
 out(`<span class="mu">System halted. Run ./${L.l.f} again (or type run ${L.l.id+1}) to reboot.</span>`);
 L=null;
}
function fin(){
 const m=L.mist,st3=m==0?3:m<3?2:1,gain=L.xp+20+(m?0:10),l0=lvl(),nb=[];
 S.xp+=gain;S.done[L.l.id]=Math.max(S.done[L.l.id]||0,st3);
 const td=new Date().toDateString(),yd=new Date(Date.now()-864e5).toDateString();
 if(S.last!=td){S.streak=S.last==yd?S.streak+1:1;S.last=td}
 const add=id=>{if(!S.badges.includes(id)){S.badges.push(id);nb.push(BG.find(b=>b[0]==id))}};
 add('first');if(!m)add('perf');if(L.max>=5)add('combo');if(S.streak>=3)add('cron');
 if(T[3].L.concat(T[4].L).every(x=>S.done[x.id]))add('ssl');
 if(T.slice(5,9).every(t=>t.L.every(x=>S.done[x.id])))add('hw');
 if(L.l.id==LS.length-1)add('nix');if(LS.every(x=>S.done[x.id]))add('all');
 save();
 const OKB='[<b class="g">  OK  </b>]';
 out('');
 out(`<span class="g">exit code: 0</span>`);
 out(`<span class="stars">${[1,2,3].map(i=>`<span class="${i<=st3?'':'off'}" style="animation-delay:${i*.25}s">★</span>`).join('')}</span>`);
 out(`<span class="mu">xp earned:</span> <b class="g">+${gain}</b>   <span class="mu">accuracy:</span> <b>${Math.round(L.tot/(L.tot+m)*100)}%</b>   <span class="mu">hp left:</span> <b class="r">${'♥'.repeat(L.hp)}</b>`,'',.5);
 if(lvl()>l0)out(`${OKB} su - ${LVS[lvl()][1]} <span class="mu">(rank up!)</span>`,'',.7);
 nb.forEach((b,i)=>out(`${OKB} Installed <b class="pp">${b[1]}</b> <span class="mu">— ${b[2]}</span>`,'',.9+i*.2));
 out(nextUp(),'',1);
 L=null;boom(m?1500:2600);
}
function zap(t){const e=document.createElement('div');e.className='fl';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),1000)}

// binary rain celebration
const cv=$('#fx'),cx=cv.getContext('2d');
function boom(ms){
 if(RM)return;
 const w=cv.width=innerWidth,h=cv.height=innerHeight,y=Array.from({length:Math.ceil(w/16)},()=>-Math.random()*40|0),c=getComputedStyle(RT).getPropertyValue('--ok').trim(),t0=performance.now();
 cv.style.opacity=1;cx.font='16px monospace';
 (function f(t){
  cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.14)';cx.fillRect(0,0,w,h);
  cx.globalCompositeOperation='source-over';cx.fillStyle=c;
  y.forEach((v,i)=>{cx.fillText(Math.random()<.5?'0':'1',i*16,v*16);y[i]=v*16>h&&Math.random()>.96?0:v+1});
  if(t-t0<ms)requestAnimationFrame(f);else{cv.style.opacity=0;setTimeout(()=>cx.clearRect(0,0,w,h),700)}
 })(t0);
}

// ---- input handling ----
function submit(v){
 menuHide();echo(v);
 if(L){lessonInput(v);setPrompt();return}
 if(v.trim()&&H[H.length-1]!=v)H.push(v);
 hi=H.length;rc=0;run(v);setPrompt();
}
const ready=()=>!$('#pl').hidden;
function type(c){if(!ready())return;if(L)return out('<span class="mu"># finish this lesson first (or type exit)</span>');IN.value='';submit(c);IN.focus()}
IN.addEventListener('input',()=>{menuHide();ghost()});
IN.addEventListener('keydown',e=>{
 if(e.key=='Tab'){e.preventDefault();if(L)return;if(GH.src=='h'&&GH.t&&atEnd()&&!TS){IN.value+=GH.t;ghost();return}return tab(e.shiftKey)}
 if(e.key=='ArrowRight'&&GH.t&&atEnd()&&!L){e.preventDefault();IN.value+=GH.t;ghost();return}
 if(e.key=='Enter'){const v=IN.value;IN.value='';submit(v);return}
 if(e.key=='ArrowUp'){e.preventDefault();if(!L&&hi>0){IN.value=H[--hi];ghost()}return}
 if(e.key=='ArrowDown'){e.preventDefault();if(!L){hi=Math.min(hi+1,H.length);IN.value=H[hi]||'';ghost()}return}
 if(e.ctrlKey&&e.key=='l'){e.preventDefault();OUT.innerHTML=''}
 if(e.ctrlKey&&e.key=='c'&&!String(getSelection())){e.preventDefault();menuHide();echo(IN.value+'^C');IN.value='';if(L){out('<span class="mu">lesson aborted, nothing saved</span>');L=null}setPrompt()}
});
document.addEventListener('click',e=>{
 skip=1;const t=e.target;let n;
 if((n=t.closest('.mi'))&&TS){TS.i=+n.dataset.i;applyTab();IN.focus();return}
 if(n=t.closest('.nm,[data-run]')){type(n.dataset.c||'run '+n.dataset.run);return}
 if(t.closest('#tty')&&!String(getSelection()))IN.focus();
});
document.addEventListener('keydown',()=>{skip=1});

// ---- boot ----
const sleep=ms=>new Promise(r=>setTimeout(r,skip?0:ms));
async function boot(){
 st();pane();
 for(const l of GRUB.concat(LOG.map(x=>`[<span class="g">  OK  </span>] ${x}`))){if(skip)break;out(l,'pre');await sleep(l[0]=='['?150:70)}
 await sleep(300);
 OUT.innerHTML='';
 out(`<pre class="ban">${BANNER}</pre>`);
 out('<span class="mu"> ~ computer science, but make it linux ~</span>\n');
 out('Welcome to <b class="g">kernel.quest 1.0 LTS</b> (GNU/Linux 6.1.0-nixos x86_64)\n\n * Study game:  Computer Science, Topic 1 (Data Representation), Topic 2 (Data Transmission) and Topic 3 (Hardware)\n * Fast start:  type <b class="x">next</b>, or click any lesson in the panel on the right\n * Explore:     <b class="x">ls</b>, <b class="x">cd</b> and <b class="x">./script.sh</b> work too · <b class="x">Tab</b> completes and suggests · <b class="x">help</b> lists everything','pre');
 if(Object.keys(S.done).length)out(nextUp());
 $('#pl').hidden=false;setPrompt();IN.focus();
}
setInterval(()=>{const c=$('#pi .clk');if(c)c.textContent=tm()},1000);
boot();
